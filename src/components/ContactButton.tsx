import { Button } from "@astryxdesign/core/Button";
import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug } from "../astryx-themes";
import { site } from "../data/site";

export function ContactButton({ label }: { label: string }) {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode="light">
      <Button
        className="button"
        label={label}
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        variant="primary"
        size="lg"
      />
    </Theme>
  );
}
