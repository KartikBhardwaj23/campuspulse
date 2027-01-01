import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import Card from "../../components/Card";

const myEvents = [
  {
    title: "AI & Web Dev Bootcamp",
    club: "TBI-GEU",
    date: "Jan 12, 2027",
    description: "Registered — Main Seminar Hall, 10:00 AM.",
  },
  {
    title: "CodeRush Hackathon",
    club: "Coding Club",
    date: "Jan 18, 2027",
    description: "Team confirmed — Lab Block B, 9:00 AM.",
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">My Dashboard</h1>
        <p className="text-gray-400 mb-8">Your upcoming registered events.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {myEvents.map((event) => (
            <Card key={event.title} {...event} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}