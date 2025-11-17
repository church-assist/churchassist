import Hero from "@/components/layout/Hero";
import SectionTitle from "@/components/ui/SectionTitle";
import SongCard from "@/components/ui/SongCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Hero />

      {/* Quick Links */}
      <SectionTitle title="Explore ChurchAssist" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 pb-20">
        <SongCard
          title="Lyrics"
          description="Find Tamil, Transliteration & Dual lyrics."
          link="/songs"
        />
        <SongCard
          title="PPT Downloads"
          description="Download customizable worship slides."
          link="/ppt"
        />
        <SongCard
          title="Software Tools"
          description="Free tools for churches and media teams."
          link="/software"
        />
      </div>
    </main>
  );
}