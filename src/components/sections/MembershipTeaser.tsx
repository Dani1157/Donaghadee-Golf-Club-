'use client'
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

const MembershipTeaser = () => {
  const memberships = [
    {
      name: 'Junior',
      price: '£295',
      features: ['Full course access', 'Junior competitions', 'Coaching sessions', 'Clubhouse access', 'Free range balls'],
      icon: '🌟',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Intermediate',
      price: '£595',
      features: ['Full course access', 'All competitions', 'Guest passes (5/year)', 'Open entry', 'Locker', 'Handicap service'],
      icon: '⭐',
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Full',
      price: '£895',
      features: ['Unlimited golf', 'All competitions', 'Guest passes (10/year)', 'Open entry', 'Locker', 'Free range balls', 'Buggy storage', 'Priority booking'],
      icon: '👑',
      color: 'from-amber-500 to-orange-500'
    },
  ];

  return (
    <section className="py-32 bg-gradient-to-br from-emerald-950 via-green-950 to-black text-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(16,185,129,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(6,95,70,0.1),transparent_50%)]" />
      </div>

      {/* Floating icons */}
      <motion.div
        className="absolute top-20 left-20 text-8xl opacity-10"
        animate={{ y: [0, 30, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        👑
      </motion.div>
      <motion.div
        className="absolute bottom-20 right-20 text-8xl opacity-10"
        animate={{ y: [0, -30, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      >
        ⭐
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-yellow-400 via-green-400 to-emerald-500 bg-clip-text text-transparent">
              Membership Options
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Join our exclusive club and experience golf at its finest
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {memberships.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
            >
              <Card className="bg-white/5 backdrop-blur-lg border-gray-800 hover:bg-white/10 transition-all duration-500 overflow-hidden group">
                <div className={'h-2 bg-gradient-to-r ' + plan.color} />
                <CardHeader className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-6xl mb-4"
                  >
                    {plan.icon}
                  </motion.div>
                  <CardTitle className="text-3xl text-white">{plan.name}</CardTitle>
                  <p className="text-4xl font-bold">
                    <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                      {plan.price}
                    </span>
                    <span className="text-sm text-gray-500 ml-2">/year</span>
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: j * 0.1 }}
                        className="flex items-center gap-3 text-gray-300"
                      >
                        <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white py-6 text-lg rounded-xl shadow-2xl hover:shadow-green-500/25 transition-all duration-300">
                    Join Now
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

                {/* Call to action */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-block p-8 bg-white/5 backdrop-blur-lg rounded-3xl border border-gray-800">
            <p className="text-2xl mb-4">Not sure which membership is right for you?</p>
            <a href="/contact">
              <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-12 py-6 text-lg rounded-xl">
                Book a Consultation
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MembershipTeaser;

