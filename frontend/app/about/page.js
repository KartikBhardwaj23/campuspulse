import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-4">About CampusPulse</h1>
        <p className="text-gray-400 leading-relaxed mb-4">
          CampusPulse is a centralized event discovery platform built for
          Graphic Era (Deemed to be University), Dehradun students. It helps
          students stay updated on fests, coding workshops, hackathons, and club
          meetups in one place.
        </p>
        <p className="text-gray-400 leading-relaxed">
          Built as part of the TBI-GEU Winter Internship Program (Intern ID:
          TBI-26200616).
        </p>
      </main>
      <Footer />
    </div>
  );
}