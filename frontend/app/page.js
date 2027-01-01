import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";

const events = [
  {
    title: "AI & Web Dev Bootcamp",
    club: "TBI-GEU",
    date: "Jan 12, 2027",
    description:
      "Hands-on workshop covering Next.js, Tailwind CSS, and building real-world full stack apps.",
  },
  {
    title: "CodeRush Hackathon",
    club: "Coding Club",
    date: "Jan 18, 2027",
    description:
      "24-hour team coding challenge focused on solving campus and community problems.",
  },
  {
    title: "UI/UX Design Jam",
    club: "Design Society",
    date: "Jan 25, 2027",
    description:
      "Learn wireframing and prototyping in Figma with live feedback from senior mentors.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <section id="events" className="max-w-6xl mx-auto px-6 py-10">
          <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event) => (
              <Card
                key={event.title}
                title={event.title}
                club={event.club}
                date={event.date}
                description={event.description}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}