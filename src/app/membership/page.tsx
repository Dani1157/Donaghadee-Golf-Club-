export default function MembershipPage() {
  return (
    <div className="min-h-screen pt-32 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-center mb-8">
          <span className="bg-gradient-to-r from-yellow-400 via-green-400 to-emerald-500 bg-clip-text text-transparent">
            Membership Options
          </span>
        </h1>
        <p className="text-xl text-center text-gray-300 mb-16">
          Join our exclusive club today
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Junior */}
          <div className="bg-white/5 backdrop-blur-lg border border-gray-800 rounded-2xl p-8 hover:bg-white/10 transition-all">
            <div className="text-6xl mb-4 text-center">🌟</div>
            <h2 className="text-3xl font-bold text-center mb-4">Junior</h2>
            <p className="text-4xl font-bold text-center text-green-400 mb-8">£295<span className="text-sm text-gray-500 ml-2">/year</span></p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-gray-300">✓ Full course access</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Junior competitions</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Coaching sessions</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Clubhouse access</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Free range balls</li>
            </ul>
            <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-4 rounded-xl font-bold transition-all">
              Join Now
            </button>
          </div>

          {/* Intermediate */}
          <div className="bg-white/5 backdrop-blur-lg border border-gray-800 rounded-2xl p-8 hover:bg-white/10 transition-all scale-105 border-2 border-green-500">
            <div className="text-6xl mb-4 text-center">⭐</div>
            <h2 className="text-3xl font-bold text-center mb-4">Intermediate</h2>
            <p className="text-4xl font-bold text-center text-green-400 mb-8">£595<span className="text-sm text-gray-500 ml-2">/year</span></p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-gray-300">✓ Full course access</li>
              <li className="flex items-center gap-3 text-gray-300">✓ All competitions</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Guest passes (5/year)</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Open entry</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Locker</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Handicap service</li>
            </ul>
            <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-4 rounded-xl font-bold transition-all">
              Join Now
            </button>
          </div>

          {/* Full */}
          <div className="bg-white/5 backdrop-blur-lg border border-gray-800 rounded-2xl p-8 hover:bg-white/10 transition-all">
            <div className="text-6xl mb-4 text-center">👑</div>
            <h2 className="text-3xl font-bold text-center mb-4">Full</h2>
            <p className="text-4xl font-bold text-center text-green-400 mb-8">£895<span className="text-sm text-gray-500 ml-2">/year</span></p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-gray-300">✓ Unlimited golf</li>
              <li className="flex items-center gap-3 text-gray-300">✓ All competitions</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Guest passes (10/year)</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Open entry</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Locker</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Free range balls</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Buggy storage</li>
              <li className="flex items-center gap-3 text-gray-300">✓ Priority booking</li>
            </ul>
            <button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-4 rounded-xl font-bold transition-all">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
