import { AchievementsSection } from "@/components/home/achievements-section";
import { EventsSection } from "@/components/home/events-section";
import { HistoryTimeline } from "@/components/home/history-timeline";
import { SiteFooter } from "@/components/home/site-footer";
import "./home-sections.css";

export default function Home() {
  return (
    <>
      <div id="top" className="overflow-hidden">
        <AchievementsSection />
        <EventsSection />
        <HistoryTimeline />
      </div>
      <SiteFooter />
    </>
  );
}
