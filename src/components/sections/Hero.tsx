'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ChevronDown, Sparkles, Award, Clock } from 'lucide-react'
import { useRef, useEffect, useState } from 'react'

export default function Hero() {
  const ref = useRef(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.3),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(6,95,70,0.2),transparent_50%)]" />
      
      {/* Moving light effect */}
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          x: mousePosition.x,
          y: mousePosition.y,
        }}
      />

      {/* Parallax Background with zoom effect */}
      <motion.div 
        style={{ y, scale }}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1587174486073-ae5e3cffd2ac?q=80&w=2070)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_80%)]" />
      </motion.div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => {
          // Use deterministic values instead of random
          const left = ((i * 13) % 100) + '%'
          const top = ((i * 17) % 100) + '%'
          return (
            <motion.div
              key={i}
              className="absolute w-0.5 h-0.5 bg-white/20 rounded-full"
              animate={{
                y: [0, -1000],
                x: Math.sin(i) * 100,
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 10 + (i % 10),
                repeat: Infinity,
                delay: i * 0.1,
                ease: 'linear'
              }}
              style={{
                left,
                top,
              }}
            />
          )
        })}
      </div>

      {/* Floating elements */}
      <motion.div
        className="absolute top-20 left-20 text-9xl opacity-5 text-white select-none"
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear'
        }}
      >
        
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-20 text-9xl opacity-5 text-white select-none"
        animate={{
          rotate: [360, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'linear'
        }}
      >
        
      </motion.div>

      {/* Main Content */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 text-center text-white max-w-6xl mx-auto px-4"
      >
        {/* Badge */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center gap-4 mb-8"
        >
          <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full text-sm font-semibold border border-white/20 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            Top 100 Golf Courses UK 2024
          </div>
          <div className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full text-sm font-semibold border border-white/20">
            Est. 1924
          </div>
        </motion.div>

        {/* Main Title with 3D effect */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-7xl md:text-9xl font-bold mb-6 relative"
        >
          <span className="bg-gradient-to-r from-emerald-300 via-green-400 to-emerald-500 bg-clip-text text-transparent drop-shadow-2xl">
            Donaghadee
          </span>
          <br />
          <span className="text-white relative">
            Golf Club
            <motion.span
              className="absolute -top-6 -right-12 text-4xl"
              animate={{ rotate: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              
            </motion.span>
          </span>
        </motion.h1>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center gap-8 mb-12"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400">18</div>
            <div className="text-sm text-gray-300">Holes</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400">71</div>
            <div className="text-sm text-gray-300">Par</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400">5904</div>
            <div className="text-sm text-gray-300">Yards</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400"></div>
            <div className="text-sm text-gray-300">5 Star</div>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl mb-12 text-gray-300 max-w-3xl mx-auto leading-relaxed"
        >
          Experience championship links golf on the stunning County Down coast.
          Where tradition meets luxury.
        </motion.p>

        {/* CTA Buttons with working links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <a href="/booking">
              <Button size="lg" className="bg-gradient-to-r from-green-400 to-emerald-600 hover:from-green-500 hover:to-emerald-700 text-white text-lg px-12 py-7 rounded-2xl shadow-2xl hover:shadow-green-500/30 transition-all duration-300 border border-white/20 font-bold tracking-wide">
                Book a Tee Time
              </Button>
            </a>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <a href="/membership">
              <Button size="lg" variant="outline" className="bg-transparent backdrop-blur-md hover:bg-white/10 text-white border-2 border-white/30 text-lg px-12 py-7 rounded-2xl shadow-2xl hover:border-white/50 transition-all duration-300 font-bold tracking-wide">
                View Membership
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex justify-center gap-8 mt-16 text-sm text-gray-400"
        >
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-green-400" /> Links Course
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-green-400" /> Open Daily
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-green-400" /> 5 Star Service
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-wider text-gray-400">Scroll</span>
          <ChevronDown className="w-5 h-5 text-gray-400" />
        </motion.div>
      </motion.div>
    </section>
  )
}
