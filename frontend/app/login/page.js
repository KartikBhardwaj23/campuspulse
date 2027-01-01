import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-xl p-8">
          <h1 className="text-2xl font-bold mb-6 text-center">Student Login</h1>
          <form className="space-y-4">
            <input
              type="email"
              placeholder="University Email"
              className="w-full px-4 py-2.5 bg-gray-950 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-blue-500"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2.5 bg-gray-950 border border-gray-700 rounded-lg text-sm focus:outline-none focus:border-blue-500"
            />
            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition"
            >
              Sign In
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}