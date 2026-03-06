'use client'
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Flag, Mountain, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const CourseShowcase = () => {
  const holes = [
    { number: 1, par: 4, yards: 398, image: '', name: 'The Gateway' },
    { number: 2, par: 3, yards: 162, image: '', name: 'The Pinnacle' },
    { number: 3, par: 5, yards: 512, image: '', name: 'The Fairway' },
    { number: 4, par: 4, yards: 421, image: '', name: 'The Dunes' },
    { number: 5, par: 4, yards: 367, image: '', name: 'The Bunker' },
    { number: 6, par: 3, yards: 178, image: '', name: 'The Cliff' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="py-32 bg-gradient-to-b from-gray-900 to-black text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
              The Championship Course
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            18 holes of stunning links golf carved through the dunes of County Down
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {holes.map((hole) => (
            <motion.div key={hole.number} variants={itemVariants}>
              <Card className="bg-white/5 border-gray-800 hover:bg-white/10 transition-all duration-500 overflow-hidden group">
                <div className="h-48 bg-gradient-to-br from-green-800 to-green-600 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-500" />
                  <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full group-hover:scale-150 transition-all duration-700" />
                  <div className="relative z-10 h-full flex items-center justify-center">
                    <span className="text-8xl filter drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-500">
                      {hole.image}
                    </span>
                  </div>
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold border border-white/20">
                    Hole {hole.number}
                  </div>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-green-400 transition-colors">
                    {hole.name}
                  </h3>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">{hole.par}</div>
                      <div className="text-xs text-gray-500">PAR</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">{hole.yards}</div>
                      <div className="text-xs text-gray-500">YARDS</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400"></div>
                      <div className="text-xs text-gray-500">RATING</div>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 pt-4 border-t border-gray-800">
                    <span className="flex items-center gap-1"><Flag className="w-3 h-3" /> Signature</span>
                    <span className="flex items-center gap-1"><Mountain className="w-3 h-3" /> Links</span>
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> Sea View</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Course stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { label: 'Course Record', value: '62', sub: 'John Smith (2023)' },
            { label: 'Average Green Size', value: '528', sub: 'sq meters' },
            { label: 'Bunkers', value: '47', sub: 'strategically placed' },
            { label: 'Water Hazards', value: '3', sub: 'in play' },
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 bg-white/5 rounded-2xl border border-gray-800">
              <div className="text-3xl font-bold text-green-400 mb-2">{stat.value}</div>
              <div className="text-sm text-gray-400 mb-1">{stat.label}</div>
              <div className="text-xs text-gray-600">{stat.sub}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CourseShowcase;
