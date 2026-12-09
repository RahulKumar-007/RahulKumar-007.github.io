import { OpeningSection } from "@/components/sections/OpeningSection";
import { ManifestoSection } from "@/components/sections/ManifestoSection";
import { SelectedWorksSection } from "@/components/sections/SelectedWorksSection";
import { ThinkingSection } from "@/components/sections/ThinkingSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ToolboxSection } from "@/components/sections/ToolboxSection";
import { EndingSection } from "@/components/sections/EndingSection";

export default function HomePage() {
  return (
    <>
      <OpeningSection />
      <ManifestoSection />
      <SelectedWorksSection />
      <ThinkingSection />
      <JourneySection />
      <ToolboxSection />
      <EndingSection />
    </>
  );
}
