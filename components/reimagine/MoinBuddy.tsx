"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type Message = { role: "user" | "assistant"; content: string };
type ChatResponse = { answer?: string; followUps?: string[] };
type BuddyState = "idle" | "peek" | "fly" | "open" | "thinking";

const starters = [
  ["What does Mohammad do?", "⌂"],
  ["What technologies does he use?", "</>"],
  ["Tell me about his projects.", "▣"],
  ["Does he provide corporate training?", "◇"],
  ["What are his achievements?", "★"],
  ["How can I work with him?", "✦"],
] as const;

function BuddyIcon({ className = "" }: { className?: string }) {
  return (
    <span className={`moin-buddy-hero ${className}`} aria-hidden="true">
      <span className="moin-buddy-pack" />
      <span className="moin-buddy-boot moin-buddy-boot-left" />
      <span className="moin-buddy-boot moin-buddy-boot-right" />
      <span className="moin-buddy-sleeve moin-buddy-sleeve-left" />
      <span className="moin-buddy-sleeve moin-buddy-sleeve-right" />
      <span className="moin-buddy-suit">
        <i className="moin-buddy-console" />
        <b>M</b>
      </span>
      <motion.span className="moin-buddy-helmet">
        <span className="moin-buddy-dome">
          <i />
          <i />
        </span>
        <span className="moin-buddy-helmet-light" />
      </motion.span>
    </span>
  );
}

function AskMoinMascot() {
  return <BuddyIcon className="ask-moin-mascot" />;
}

export function MoinBuddy() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [followUps, setFollowUps] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [typing, setTyping] = useState<{
    words: string[];
    count: number;
    full: string;
  } | null>(null);
  const [state, setState] = useState<BuddyState>("idle");
  const lenis = useLenis();
  const inputRef = useRef<HTMLInputElement>(null);
  const chatBodyRef = useRef<HTMLDivElement>(null);
  const peekTimer = useRef<number | null>(null);
  const flyTimer = useRef<number | null>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 90, damping: 16, mass: 0.7 });
  const springY = useSpring(pointerY, { stiffness: 90, damping: 16, mass: 0.7 });
  const buddyX = useTransform(springX, (v) => v * 7);
  const buddyY = useTransform(springY, (v) => v * 5);
  const buddyRotate = useTransform(springX, (v) => v * 5);
  const buddyRotateY = useTransform(springX, (v) => v * -10);
  const eyeX = useTransform(springX, (v) => v * 2);
  const eyeY = useTransform(springY, (v) => v * 1.5);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 2);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [pointerX, pointerY]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      /* State flips land through the rAF channel — the effect must not
         cascade renders synchronously (react-hooks/set-state-in-effect). */
      const raf = requestAnimationFrame(() => setState("open"));
      window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => cancelAnimationFrame(raf);
    }

    if (loading) {
      const raf = requestAnimationFrame(() => setState("thinking"));
      return () => cancelAnimationFrame(raf);
    }

    const schedulePeek = () => {
      requestAnimationFrame(() => setState("idle"));
      peekTimer.current = window.setTimeout(() => {
        setState("peek");
        window.setTimeout(() => setState("idle"), 1450);
      }, 12000);
    };

    const scheduleFly = () => {
      flyTimer.current = window.setTimeout(() => {
        setState("fly");
        window.setTimeout(() => {
          setState("idle");
          schedulePeek();
        }, 1100);
      }, 26000);
    };

    schedulePeek();
    scheduleFly();
    return () => {
      if (peekTimer.current) window.clearTimeout(peekTimer.current);
      if (flyTimer.current) window.clearTimeout(flyTimer.current);
    };
  }, [open, loading]);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (open) {
      lenis?.stop();
      html.classList.add("ask-moin-scroll-lock");
      const previousHtmlOverflow = html.style.overflow;
      const previousBodyOverflow = body.style.overflow;
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";

      return () => {
        html.classList.remove("ask-moin-scroll-lock");
        html.style.overflow = previousHtmlOverflow;
        body.style.overflow = previousBodyOverflow;
        lenis?.start();
      };
    }

    lenis?.start();
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;

    const node = chatBodyRef.current;
    if (!node) return;

    const stopLenisWheel = (event: WheelEvent) => {
      event.stopPropagation();
    };
    const stopLenisTouch = (event: TouchEvent) => {
      event.stopPropagation();
    };

    node.addEventListener("wheel", stopLenisWheel, { capture: true, passive: true });
    node.addEventListener("touchmove", stopLenisTouch, { capture: true, passive: true });

    return () => {
      node.removeEventListener("wheel", stopLenisWheel, { capture: true });
      node.removeEventListener("touchmove", stopLenisTouch, { capture: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const frame = window.requestAnimationFrame(() => {
      const node = chatBodyRef.current;
      if (!node) return;
      node.scrollTo({
        top: node.scrollHeight,
        behavior: "smooth",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [open, messages, loading, followUps, typing]);

  // Word-by-word typing reveal: providers return the full answer at once, so
  // the panel reveals it progressively to mimic streaming.
  useEffect(() => {
    if (!typing) return;

    const total = typing.words.length;
    const step = Math.max(1, Math.ceil(total / 85));
    const ticks = Math.max(1, Math.ceil(total / step));
    const tickMs = Math.max(20, Math.min(60, Math.round(1900 / ticks)));
    const next = Math.min(total, typing.count + step);
    const { full, words } = typing;

    const timer = window.setTimeout(() => {
      if (next >= total) {
        setMessages((current) => [...current, { role: "assistant", content: full }]);
        setTyping(null);
      } else {
        setTyping({ words, count: next, full });
      }
    }, tickMs);

    return () => window.clearTimeout(timer);
  }, [typing]);

  function deliverAnswer(content: string) {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = content.match(/\S+\s*/g) ?? [];

    if (prefersReducedMotion || words.length === 0) {
      setMessages((current) => [...current, { role: "assistant", content }]);
      return;
    }

    setTyping({ words, count: 0, full: content });
  }

  async function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    // Flush any in-progress typing answer so messages never arrive out of order.
    const pendingMessages = typing
      ? [...messages, { role: "assistant" as const, content: typing.full }]
      : messages;
    const conversation = [
      ...pendingMessages,
      { role: "user" as const, content: trimmed },
    ].slice(-12);

    setMessages(conversation);
    setTyping(null);
    setFollowUps([]);
    setInput("");
    setLoading(true);
    setState("thinking");

    try {
      const response = await fetch("/api/ask-moin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          messages: pendingMessages.slice(-12),
        }),
      });
      const data = (await response.json()) as ChatResponse;
      setFollowUps(data.followUps?.slice(0, 3) ?? []);
      deliverAnswer(
        data.answer ??
          "I can brief you on Mohammad's work, engineering, training, and projects.",
      );
    } catch {
      deliverAnswer("I'm having trouble connecting right now. Try again in a moment.");
    } finally {
      setLoading(false);
      if (!open) setState("idle");
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(input);
  }

  const isPeeking = state === "peek";
  const isFlying = state === "fly";

  return (
    <div className={`moin-buddy moin-buddy-state-${state}`}>
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {open && (
            <div className="moin-buddy-portal">
              <button
                type="button"
                className="ask-moin-scrim"
                aria-label="Close Ask Moin"
                onClick={() => setOpen(false)}
              />
          <motion.section
            className="ask-moin-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ask-moin-title"
            initial={{ opacity: 0, y: 18, scale: 0.96, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            aria-label="Ask Moin"
            style={{ width: "520px", maxWidth: "calc(100vw - 32px)", height: "auto", maxHeight: "min(620px, calc(100svh - 120px))" }}
          >
            <div className="ask-moin-header">
              <div className="ask-moin-brand">
                <span className="ask-moin-brand-mark">M</span>
                <span className="mono">MOHAMMAD MOIN · ENDURANCE COMMS</span>
              </div>
              <button
                type="button"
                className="ask-moin-close"
                onClick={() => setOpen(false)}
                aria-label="Close Ask Moin"
              >
                ×
              </button>
            </div>

            <div
              ref={chatBodyRef}
              className="ask-moin-body"
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              style={{ touchAction: "pan-y" }}
            >
              {messages.length === 0 ? (
                <div className="ask-moin-intro">
                  <div className="ask-moin-hero-mascot">
                    <AskMoinMascot />
                  </div>
                  <div className="ask-moin-intro-copy">
                    <span className="ask-moin-kicker mono">COMMS // ASK MOIN</span>
                    <h3 id="ask-moin-title">Curious about the mission?</h3>
                    <p>
                      Ask me anything about Mohammad&apos;s experience,
                      engineering, consulting, training, or projects.
                    </p>
                  </div>
                  <div className="ask-moin-starters">
                    {starters.map(([starter, icon]) => (
                      <button key={starter} type="button" onClick={() => void ask(starter)}>
                        <span className="ask-moin-starter-icon" aria-hidden="true">{icon}</span>
                        <span>{starter}</span>
                        <span className="ask-moin-starter-arrow" aria-hidden="true">→</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="ask-moin-messages" aria-live="polite">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={`ask-moin-message ask-moin-message-${message.role}`}
                    >
                      {message.content}
                    </div>
                  ))}
                  {typing && (
                    <div
                      className="ask-moin-message ask-moin-message-assistant ask-moin-message-typing"
                      aria-live="off"
                    >
                      {typing.words.slice(0, typing.count).join("")}
                      <span className="ask-moin-caret" aria-hidden="true" />
                    </div>
                  )}
                  {loading && (
                    <div className="ask-moin-skeleton" role="status" aria-label="Moin is preparing a response">
                      <span className="ask-moin-skeleton-line" />
                      <span className="ask-moin-skeleton-line" />
                      <span className="ask-moin-skeleton-line" />
                      <span className="ask-moin-skeleton-line" />
                    </div>
                  )}
                  {!loading && !typing && messages.some((message) => message.role === "assistant") && followUps.length > 0 && (
                    <div className="ask-moin-followups" aria-label="Suggested follow-up questions">
                      <span>Explore next</span>
                      <div>
                        {followUps.map((question) => (
                          <button
                            key={question}
                            type="button"
                            onClick={() => void ask(question)}
                            disabled={loading}
                          >
                            {question}
                            <span aria-hidden="true">→</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <form className="ask-moin-form" onSubmit={submit}>
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about Mohammad..."
                aria-label="Ask about Mohammad"
                maxLength={500}
              />
              <button type="submit" disabled={!input.trim() || loading} aria-label="Send question">
                ↑
              </button>
            </form>
            <small className="ask-moin-note">ENCRYPTED CHANNEL · BRIEF ANSWERS · TEXT ONLY</small>
          </motion.section>
          </div>
          )}
        </AnimatePresence>,
        document.body,
      )}

      <motion.button
        type="button"
        className={`moin-buddy-orb ${open ? "is-open" : ""}`}
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close Ask Moin" : "Open Ask Moin"}
        aria-expanded={open}
        style={{
          x: buddyX,
          y: buddyY,
          rotate: buddyRotate,
          rotateY: buddyRotateY,
        }}
        animate={{
          x: isPeeking ? -30 : isFlying ? -80 : 0,
          y: isPeeking ? 10 : isFlying ? -100 : 0,
          rotate: isFlying ? -8 : 0,
          scale: isFlying ? 1.04 : isPeeking ? 0.92 : 1,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 16, mass: 0.55 }}
        whileHover={{ scale: 1.06, y: -6 }}
        whileTap={{ scale: 0.94 }}
      >
        <motion.span className="moin-buddy-hero" style={{ x: eyeX, y: eyeY }}>
          <span className="moin-buddy-pack" />
          <span className="moin-buddy-boot moin-buddy-boot-left" />
          <span className="moin-buddy-boot moin-buddy-boot-right" />
          <span className="moin-buddy-sleeve moin-buddy-sleeve-left" />
          <span className="moin-buddy-sleeve moin-buddy-sleeve-right" />
          <span className="moin-buddy-suit">
            <i className="moin-buddy-console" />
            <b>M</b>
          </span>
          <motion.span className="moin-buddy-helmet" style={{ x: eyeX, y: eyeY }}>
            <span className="moin-buddy-dome">
              <motion.i style={{ x: eyeX, y: eyeY }} />
              <motion.i style={{ x: eyeX, y: eyeY }} />
            </span>
            <span className="moin-buddy-helmet-light" />
          </motion.span>
        </motion.span>
      </motion.button>
    </div>
  );
}
