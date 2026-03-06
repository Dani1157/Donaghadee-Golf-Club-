'use client'
import { motion } from 'framer-motion'
import { Phone, Calendar } from 'lucide-react'

export default function FloatingButton() {
  return (
    <motion.div
      initial={{ scale: 0, x: 100 }}
      animate={{ scale: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
    >
      <motion.a
        href="tel:02891883624"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 flex items-center justify-center group"
      >
        <Phone className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 whitespace-nowrap">
          Call Now
        </span>
      </motion.a>
      
      <motion.a
        href="#booking"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center group"
      >
        <Calendar className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 whitespace-nowrap">
          Book Now
        </span>
      </motion.a>
    </motion.div>
  )
}
