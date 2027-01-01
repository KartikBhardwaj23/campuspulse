export default function Card({ title, club, date, description }) {
  return (
    <div className="p-6 bg-gray-900 border border-gray-800 rounded-xl flex flex-col justify-between hover:border-blue-500/50 transition">
      <div>
        <div className="flex items-center justify-between text-xs text-blue-400 mb-3">
          <span className="font-medium">{club}</span>
          <span className="text-gray-400">{date}</span>
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
        <p className="text-sm text-gray-400 leading-relaxed mb-6">
          {description}
        </p>
      </div>
      <button className="w-full py-2.5 text-sm font-medium bg-gray-800 hover:bg-blue-600 text-white rounded-lg transition">
        RSVP Now
      </button>
    </div>
  );
}