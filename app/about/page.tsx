import { SubpageView } from "@/components/subpage/SubpageView";
import { aboutPage } from "@/lib/subpages/about";
import { buildSubpageMetadata } from "@/lib/subpages/metadata";
import { profilePageSchema } from "@/lib/seo";

export const metadata = buildSubpageMetadata(aboutPage);

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
      />
      <SubpageView page={aboutPage} />
    </>
  );
}
