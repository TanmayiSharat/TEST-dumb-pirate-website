/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Anchor, Compass, Map as MapIcon, Shield, Skull, Sword, Waves } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden selection:bg-gold/30">
      {/* Atmospheric Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="atmosphere absolute inset-0" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Skull className="w-8 h-8 text-gold" />
          <span className="text-xl font-bold tracking-tighter uppercase">Pirate's Cove</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest opacity-60">
          <a href="#" className="hover:text-gold transition-colors">The Fleet</a>
          <a href="#" className="hover:text-gold transition-colors">Treasure</a>
          <a href="#" className="hover:text-gold transition-colors">Bounty</a>
          <a href="#" className="hover:text-gold transition-colors">Join</a>
        </div>
        <button className="px-6 py-2 glass rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
          Enlist Now
        </button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-[10px] font-bold uppercase tracking-[0.2em] text-gold mb-6">
              <Waves className="w-3 h-3" />
              <span>Sailing the Uncharted</span>
            </div>
            <h1 className="text-7xl md:text-8xl font-bold leading-[0.9] tracking-tighter mb-8">
              RULE THE <br />
              <span className="text-gold italic">HIGH SEAS</span>
            </h1>
            <p className="text-lg text-white/60 max-w-md mb-10 leading-relaxed">
              Join the most feared fleet in the Caribbean. Claim your share of the bounty and etch your name in the annals of history.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-gold text-black font-bold uppercase tracking-widest rounded-sm hover:scale-105 transition-transform">
                Claim Yer Bounty
              </button>
              <button className="px-8 py-4 glass font-bold uppercase tracking-widest rounded-sm hover:bg-white/10 transition-all flex items-center gap-2">
                <Compass className="w-5 h-5" />
                Explore Map
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative aspect-square"
          >
            <div className="absolute inset-0 bg-gold/20 blur-[120px] rounded-full" />
            <div className="relative w-full h-full glass rounded-3xl overflow-hidden border-white/10 flex items-center justify-center p-12">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/old-map.png')] bg-repeat" />
              </div>
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Anchor className="w-48 h-48 text-gold drop-shadow-[0_0_30px_rgba(212,175,55,0.4)]" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Features Grid */}
      <section className="relative z-10 bg-white/5 py-32 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold tracking-tight mb-4 uppercase">The Pirate's Code</h2>
            <div className="w-20 h-1 bg-gold mx-auto" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Sword, title: "Combat Ready", desc: "Master the blade and the cannon. No ship is safe from our wrath." },
              { icon: MapIcon, title: "Hidden Isles", desc: "Discover secret ports and uncharted territories unknown to the crown." },
              { icon: Shield, title: "Brotherhood", desc: "A code of honor that binds us. We sail together, we fight together." }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 glass rounded-2xl border-white/5"
              >
                <feature.icon className="w-10 h-10 text-gold mb-6" />
                <h3 className="text-xl font-bold mb-4 uppercase tracking-tight">{feature.title}</h3>
                <p className="text-white/50 leading-relaxed text-sm">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <Skull className="w-6 h-6 text-gold/50" />
            <span className="text-sm font-bold tracking-widest uppercase opacity-50">Pirate's Cove © 1724</span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">
            <a href="#" className="hover:text-gold transition-colors">Terms of the Code</a>
            <a href="#" className="hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-gold transition-colors">Contact Quartermaster</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
