'use client'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Phone, Mail, MapPin, Calendar, Clock, Users } from 'lucide-react'
import WeatherForecast from '@/components/WeatherForecast'
import { useState } from 'react'

export default function BookingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    players: '1'
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Booking request:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  // Generate time options
  const timeOptions = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
  ]

  // Player options
  const playerOptions = ['1 Player', '2 Players', '3 Players', '4 Players']

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.h1 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold text-center mb-4"
        >
          <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Book Your Tee Time
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-center text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          Reserve your round at Donaghadee Golf Club. Check the weather and choose your perfect time.
        </motion.p>

        {/* Weather Alert */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mb-8"
        >
          <div className="bg-gradient-to-r from-blue-500/20 to-green-500/20 border border-green-500/30 rounded-xl p-4 text-center">
            <p className="text-green-400">
              ⛅ Check the forecast below before booking your round!
            </p>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Booking Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-gray-800"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-green-400" />
              Booking Details
            </h2>
            
            {submitted && (
              <div className="mb-6 bg-green-500/20 border border-green-500 rounded-lg p-4 text-green-400">
                ✓ Booking request sent! We'll contact you shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/10 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                  placeholder="John Smith" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/10 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                  placeholder="john@example.com" 
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                <input 
                  type="tel" 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white/10 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                  placeholder="028 9188 3624" 
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Date</label>
                  <input 
                    type="date" 
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-white/10 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Time</label>
                  <select 
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full bg-white/10 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                  >
                    <option value="" disabled>Select a time</option>
                    {timeOptions.map((time) => (
                      <option key={time} value={time} className="text-gray-900 bg-white">
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Number of Players</label>
                <select 
                  value={formData.players}
                  onChange={(e) => setFormData({...formData, players: e.target.value})}
                  className="w-full bg-white/10 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                >
                  {playerOptions.map((option, index) => (
                    <option key={option} value={String(index + 1)} className="text-gray-900 bg-white">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <Button 
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-4 text-lg rounded-xl shadow-2xl hover:shadow-green-500/25 transition-all duration-300"
              >
                Request Booking
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Weather */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* Contact Info */}
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-gray-800">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Phone className="w-6 h-6 text-green-400" />
                Contact Information
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5 text-green-400" />
                  <a href="tel:02891883624" className="hover:text-green-400 transition-colors">028 9188 3624</a>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                  <Mail className="w-5 h-5 text-green-400" />
                  <a href="mailto:bookings@donaghadeegolfclub.com" className="hover:text-green-400 transition-colors">bookings@donaghadeegolfclub.com</a>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all">
                  <MapPin className="w-5 h-5 text-green-400" />
                  <span>Warren Road, Donaghadee BT21 0PQ</span>
                </div>
              </div>
            </div>

            {/* Weather Forecast */}
            <WeatherForecast />

            {/* Quick Tips */}
            <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-2xl p-6 border border-green-500/20">
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5 text-green-400" />
                Booking Tips
              </h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-center gap-2">• Best times: Early morning for calm conditions</li>
                <li className="flex items-center gap-2">• Weekends book up fast - plan ahead!</li>
                <li className="flex items-center gap-2">• Check weather for the best experience</li>
                <li className="flex items-center gap-2">• Cancellations: 24hr notice please</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
