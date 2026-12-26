import type { ImageAsset, NavLink } from "../content";
import { CaptionedImage } from "./CaptionedImage";
import { LinkList } from "./LinkList";
import { SectionIntro } from "./SectionIntro";
import { SplitSection } from "./SplitSection";

type EivindvikSectionProps = {
  eyebrow: string;
  title: string;
  text: string;
  links: NavLink[];
  image: ImageAsset;
  caption: string;
};

export function EivindvikSection({ eyebrow, title, text, links, image, caption }: EivindvikSectionProps) {
  return (
    <SplitSection
      id="om-eivindvik"
      labelledBy="eivindvik-title"
      tone="sky"
      text={
        <SectionIntro eyebrow={eyebrow} title={title} titleId="eivindvik-title">
          <p className="section-text">{text}</p>
          <LinkList links={links} />
        </SectionIntro>
      }
      media={<CaptionedImage image={image} caption={caption} sizes="(max-width: 860px) 100vw, 631px" />}
    />
  );
}
