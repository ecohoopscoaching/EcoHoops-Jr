
import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  Menu, 
  X, 
  CheckCircle2, 
  Trophy, 
  Users, 
  Target, 
  Flame, 
  Brain, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  Scale
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Sub-components ---

const EcoHoopsLogo = ({ className = "w-12 h-12" }: { className?: string }) => (
  <svg 
    viewBox="0 0 400 400" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Basketball Ribs */}
    <path 
      d="M100 130 C 100 50, 300 50, 300 130" 
      stroke="currentColor" 
      strokeWidth="12" 
      strokeLinecap="round" 
    />
    <path 
      d="M140 130 C 140 80, 260 80, 260 130" 
      stroke="currentColor" 
      strokeWidth="8" 
      strokeLinecap="round" 
    />
    <path 
      d="M200 65 L 200 130" 
      stroke="currentColor" 
      strokeWidth="10" 
      strokeLinecap="round" 
    />
    <path 
      d="M155 85 L 180 130" 
      stroke="currentColor" 
      strokeWidth="8" 
      strokeLinecap="round" 
    />
    <path 
      d="M245 85 L 220 130" 
      stroke="currentColor" 
      strokeWidth="8" 
      strokeLinecap="round" 
    />

    {/* ECOHOOPS Text (Stylized) */}
    <text 
      x="50%" 
      y="190" 
      textAnchor="middle" 
      fill="currentColor" 
      className="font-bebas" 
      style={{ fontSize: '72px', fontWeight: 'bold', letterSpacing: '-2px' }}
    >
      ECOHOOPS
    </text>

    {/* Maple Leaf */}
    <path 
      d="M200 215 L 205 225 L 215 222 L 212 232 L 222 238 L 210 240 L 212 252 L 200 245 L 188 252 L 190 240 L 178 238 L 188 232 L 185 222 L 195 225 Z" 
      fill="currentColor" 
    />

    {/* BASKETBALL Curved Text */}
    <path id="curve" d="M 80 230 A 130 130 0 0 0 320 230" fill="transparent" />
    <text fill="currentColor" className="font-bebas" style={{ fontSize: '32px', letterSpacing: '8px' }}>
      <textPath href="#curve" startOffset="50%" textAnchor="middle">
        BASKETBALL
      </textPath>
    </text>
  </svg>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group">
          <EcoHoopsLogo className="w-14 h-14 md:w-16 md:h-16 text-[#97B3D2] group-hover:scale-110 transition-transform" />
          <div className="flex flex-col">
            <span className="font-bebas text-2xl md:text-3xl tracking-wider text-white leading-none">ECOHOOPS</span>
            <span className="font-bebas text-lg md:text-xl text-[#97B3D2] leading-none tracking-widest">JR</span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-widest uppercase">
          <a href="#problem" className="hover:text-[#97B3D2] transition-colors">The Problem</a>
          <a href="#solution" className="hover:text-[#97B3D2] transition-colors">The Fix</a>
          <a href="#method" className="hover:text-[#97B3D2] transition-colors">The Method</a>
          <a href="#faq" className="hover:text-[#97B3D2] transition-colors">FAQ</a>
          <button className="bg-[#97B3D2] text-[#0A0F14] px-8 py-2.5 rounded-full hover:bg-white transition-all transform hover:scale-105 active:scale-95 font-bebas text-xl tracking-wider">
            REGISTER
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4 font-bebas text-2xl">
              <a href="#problem" onClick={() => setIsMobileMenuOpen(false)}>The Problem</a>
              <a href="#solution" onClick={() => setIsMobileMenuOpen(false)}>The Fix</a>
              <a href="#method" onClick={() => setIsMobileMenuOpen(false)}>The Method</a>
              <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>FAQ</a>
              <button className="bg-[#97B3D2] text-[#0A0F14] py-3 rounded-lg">REGISTER</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2090&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-40 grayscale"
          alt="Urban Basketball Court"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F14]/20 via-transparent to-[#0A0F14]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.h1 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-bebas text-6xl md:text-9xl leading-[0.9] mb-6 text-white text-shadow-neon"
        >
          STOP PAYING TO WATCH YOUR 6-YEAR-OLD <span className="text-[#97B3D2]">STAND IN THE CORNER.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto"
        >
          Most youth basketball programs treat kids like tiny NBA players. <br className="hidden md:block"/>
          <span className="text-white font-semibold">We treat them like kids.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <button className="bg-white text-[#0A0F14] font-bebas text-3xl px-12 py-4 rounded-sm hover:bg-[#97B3D2] transition-all transform hover:-translate-y-1 shadow-xl flex items-center gap-4 mx-auto group">
            JOIN THE REVOLUTION
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

const Problem = () => {
  const cards = [
    {
      title: "The Mini-Adult Myth",
      icon: <Users className="text-[#97B3D2]" size={32} />,
      content: "They think a 7-year-old is just a 30-year-old man who shrank in the dryer. Trying to run 'NBA_Playbook.exe' on a 6-year-old's brain causes the system to crash."
    },
    {
      title: "The 'Airport' Problem",
      icon: <Target className="text-[#97B3D2]" size={32} />,
      content: "The court is too big. For a kid, a full court feels like running from Toronto to Montreal just to shoot once. They spend the game running, not playing."
    },
    {
      title: "The 'Ghost' Problem",
      icon: <Flame className="text-[#97B3D2]" size={32} />,
      content: "In a 5v5 game, the average child touches the ball twice in an hour. You can't get better at painting if you never touch the brush."
    }
  ];

  return (
    <section id="problem" className="py-24 px-6 bg-[#0D1219]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="font-bebas text-5xl md:text-7xl mb-4">WHY YOUR KID HATES <br/><span className="text-[#97B3D2]">"ORGANIZED" SPORTS</span></h2>
          <p className="text-gray-400 max-w-xl text-lg italic">Most programs operate on a lie: The Mini-Adult Myth.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-2xl relative overflow-hidden group"
            >
              <div className="mb-6">{card.icon}</div>
              <h3 className="font-bebas text-3xl mb-4 text-white uppercase group-hover:text-[#97B3D2] transition-colors">{card.title}</h3>
              <p className="text-gray-400 leading-relaxed">{card.content}</p>
              <div className="absolute top-0 right-0 p-4 opacity-5 text-8xl font-bebas select-none">0{i+1}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 glass p-8 rounded-2xl text-center border-[#97B3D2]/30">
          <p className="text-xl text-white italic">"It’s not coaching. It’s just a track meet where a ball occasionally rolls by."</p>
        </div>
      </div>
    </section>
  );
};

const Solution = () => {
  return (
    <section id="solution" className="py-24 px-6 overflow-hidden relative">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-block bg-[#97B3D2] text-[#0A0F14] font-bold px-4 py-1 rounded-sm mb-6 uppercase tracking-widest text-sm">
            The Belgium Revolution
          </div>
          <h2 className="font-bebas text-5xl md:text-7xl mb-8 leading-none">HOW WE FIXED IT <br/><span className="text-[#97B3D2]">(THE "WE SUCK" MOMENT)</span></h2>
          
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              In the year 2000, Belgium was terrible at soccer. They realized their system was broken because they were forcing kids to play the "Adult Game."
            </p>
            <p>
              A visionary named <span className="text-white font-bold italic">Kris Van Der Haegen</span> flipped the script. He realized that 5-year-olds are Egocentric. They don't want to pass. They want the ball.
            </p>
            <div className="glass p-6 border-l-4 border-[#97B3D2]">
              <p className="text-white font-semibold italic">"My son scored 4 goals today. Last year he didn't score one."</p>
              <p className="text-sm text-gray-400 mt-2">— Text from a parent after the fix.</p>
            </div>
            <p className="font-bebas text-3xl text-white mt-8">
              Belgium went from #66 in the world to <span className="text-[#97B3D2]">#1.</span>
            </p>
            <p className="font-semibold text-white">
              At EcoHoops, we are the only program applying this World #1 methodology to basketball.
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-[#97B3D2]/20 blur-3xl rounded-full group-hover:bg-[#97B3D2]/30 transition-all"></div>
          <img 
            src="https://images.unsplash.com/photo-1544919982-b61976f0ba43?q=80&w=1922&auto=format&fit=crop" 
            className="rounded-3xl shadow-2xl relative z-10 border border-white/10"
            alt="Young Basketball Player Focused"
          />
          <div className="absolute bottom-10 left-10 z-20 glass p-6 rounded-xl border-[#97B3D2]/50">
             <div className="text-[#97B3D2] font-bebas text-4xl">1V1 / 2V2 / 3V3</div>
             <div className="text-xs uppercase tracking-widest text-gray-400">Survival Skills First</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Method = () => {
  const bands = [
    {
      id: "BAND 1",
      title: "THE MINI HOOPERS",
      age: "Ages 5–6",
      format: "1v1 (Me vs. You)",
      desc: "Asking a 5-year-old to share the ball is like asking a cat to do your laundry. We embrace it. No passing. Just ball mastery.",
      goal: "Every kid has a ball, every kid scores."
    },
    {
      id: "BAND 2",
      title: "THE ROOKIE HOOPERS",
      age: "Ages 7–8",
      format: "2v2 (Me + One)",
      desc: "In 5v5, a shy kid can hide in the corner. In 2v2, there is nowhere to hide. You have to dribble. You have to defend.",
      goal: "We industrialize 'Street Ball' for survival skills."
    },
    {
      id: "BAND 3",
      title: "THE HOOPERS",
      age: "Ages 9–10",
      format: "3v3 (Me + Us)",
      desc: "Now that they can handle the ball, we add a third player to create Triangles.",
      goal: "Real basketball tactics (Spacing, Cutting, Helping)."
    }
  ];

  return (
    <section id="method" className="py-24 px-6 bg-[#0A0E14] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-bebas text-5xl md:text-8xl mb-4 leading-none uppercase">WE DON'T TEACH <br/>SHAKESPEARE TO TODDLERS</h2>
          <p className="text-[#97B3D2] font-bebas text-3xl uppercase tracking-widest">We teach the ABCs.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative z-10">
          {bands.map((band, idx) => (
            <div key={idx} className="flex flex-col h-full">
               <div className="text-[#97B3D2] font-bebas text-2xl mb-2">{band.id}</div>
               <div className="glass p-10 rounded-3xl border-white/5 flex-grow group hover:border-[#97B3D2]/50 transition-all flex flex-col">
                  <div className="text-3xl font-bebas mb-1 text-white">{band.title}</div>
                  <div className="text-sm font-semibold text-[#97B3D2] mb-6 tracking-widest uppercase">{band.age}</div>
                  
                  <div className="flex-grow">
                    <div className="bg-white/5 p-4 rounded-xl mb-6">
                      <span className="text-xs uppercase text-gray-400 block mb-1">Format</span>
                      <span className="text-xl font-bold">{band.format}</span>
                    </div>
                    <p className="text-gray-400 mb-8 leading-relaxed italic">"{band.desc}"</p>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <span className="text-xs uppercase text-[#97B3D2] block mb-1">The Goal</span>
                    <span className="text-lg font-bebas text-white uppercase">{band.goal}</span>
                  </div>
               </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center text-gray-500 font-medium italic">
          "In school, you don't start with Calculus; you start with '1 + 1.'"
        </div>
      </div>
    </section>
  );
};

const Science = () => {
  return (
    <section className="py-24 px-6 bg-[#0D1219]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-bebas text-6xl md:text-7xl leading-none">WE DON’T GUESS. <br/><span className="text-[#97B3D2]">WE FOLLOW THE DATA.</span></h2>
          </div>
          <div className="text-right">
             <div className="flex items-center gap-2 justify-end text-[#97B3D2] font-bold mb-1">
               <TrendingUp size={20} /> 
               <span>SCIENCE TRANSLATED</span>
             </div>
             <p className="text-gray-400">Evidence-based athlete development.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass p-10 rounded-3xl relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 text-white/5 rotate-12">
               <Brain size={180} />
            </div>
            <h3 className="font-bebas text-4xl mb-6 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-[#97B3D2] text-[#0A0F14] flex items-center justify-center font-bold italic">1</span>
              EQUIPMENT SCALING
            </h3>
            <div className="space-y-6 relative z-10">
              <div>
                <h4 className="font-bold text-white text-lg mb-2">The Science:</h4>
                <p className="text-gray-400 leading-relaxed">Research proves that heavy balls force kids to "heave" from the hip, ruining their shot forever.</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <span className="text-[#97B3D2] block font-bold mb-1">Small Balls</span>
                  <p className="text-xs text-gray-400">Size 5 (27.5") - they actually fit in a kid's hand.</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <span className="text-[#97B3D2] block font-bold mb-1">Low Rims</span>
                  <p className="text-xs text-gray-400">8-foot hoops. Your 7-year-old isn't LeBron (yet).</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-10 rounded-3xl relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 text-white/5 -rotate-12">
               <Scale size={180} />
            </div>
            <h3 className="font-bebas text-4xl mb-6 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-[#97B3D2] text-[#0A0F14] flex items-center justify-center font-bold italic">2</span>
              BIO-BANDING
            </h3>
            <div className="space-y-6 relative z-10">
              <div>
                <h4 className="font-bold text-white text-lg mb-2">The Science:</h4>
                <p className="text-gray-400 leading-relaxed">A January baby is often 6 inches taller than a December baby. Standard age grouping is flawed.</p>
              </div>
              <div className="bg-[#97B3D2]/10 p-6 rounded-xl border border-[#97B3D2]/30">
                <p className="text-white font-semibold">"No kid gets crushed. No kid gets bored."</p>
                <p className="text-sm text-gray-400 mt-2">If your child is a "Late Bloomer", they play in a group where they can succeed based on biological maturity, not just birth year.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Promise = () => {
  const promises = [
    "Kids Come First. If it feeds the adult's ego but hurts the kid, we don't do it.",
    "Mistakes are Mandatory. If they aren't messing up, they aren't learning.",
    "No Lap Lines. Standing in line is for the DMV, not basketball.",
    "Mental Health Matters. No yelling. No shaming. Just coaching."
  ];

  return (
    <section className="py-24 px-6 relative bg-black">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-6">
          <ShieldCheck className="text-[#97B3D2]" />
          <span className="uppercase tracking-[0.3em] font-bold text-sm">Our Sacred Code</span>
        </div>
        <h2 className="font-bebas text-7xl md:text-9xl mb-12 uppercase text-white">THE PARENT <br/><span className="text-[#97B3D2]">PROMISE</span></h2>
        
        <div className="grid md:grid-cols-2 gap-6 text-left">
           {promises.map((text, i) => (
             <motion.div 
               key={i}
               whileInView={{ opacity: 1, x: 0 }}
               initial={{ opacity: 0, x: -20 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="glass p-8 rounded-2xl flex gap-6 items-start"
             >
               <CheckCircle2 className="text-[#97B3D2] flex-shrink-0 mt-1" />
               <p className="text-xl font-medium leading-relaxed">{text}</p>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "But isn't basketball a team sport?",
      a: "As Kris says: 'Yes... when they are adults.' Right now, they need to learn how to control their own body and the ball. You can't be part of a team if you can't catch the pass."
    },
    {
      q: "My kid plays in a 5v5 league. Should I pull them out?",
      a: "Watch their next game. Count how many seconds they actually touch the ball. If it's less than 60 seconds, they aren't playing basketball; they're doing cardio. EcoHoops is the antidote."
    },
    {
      q: "Will they play 'real' games?",
      a: "They will play 1v1, 2v2, and 3v3 tournaments. These are harder than 5v5 because you are involved in every single play."
    }
  ];

  return (
    <section id="faq" className="py-24 px-6 bg-[#0D1219]">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-bebas text-6xl text-center mb-16">FOR THE <span className="text-[#97B3D2]">SKEPTICS</span></h2>
        
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden border-white/5">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-8 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-2xl font-bebas uppercase tracking-wide">{faq.q}</span>
                <ChevronDown className={`transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-[#97B3D2]' : ''}`} />
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-8 pt-0 text-gray-400 text-lg leading-relaxed border-t border-white/5 mt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#0A0F14] pt-24 pb-12 px-6 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h2 className="font-bebas text-6xl md:text-8xl mb-8 leading-none">READY TO JOIN THE #1 <br/><span className="text-[#97B3D2]">DEVELOPMENT SYSTEM?</span></h2>
        <p className="text-2xl text-gray-400 mb-12">We don't build trophies. We build people.</p>
        
        <button className="bg-[#97B3D2] text-[#0A0F14] font-bebas text-4xl px-16 py-6 rounded-sm hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(151,179,210,0.3)] mb-20">
          REGISTER FOR ECOHOOPS JR.
        </button>

        <div className="grid md:grid-cols-3 gap-12 text-left pt-16 border-t border-white/5">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <EcoHoopsLogo className="w-16 h-16 text-[#97B3D2]" />
              <div className="flex flex-col">
                <span className="font-bebas text-3xl tracking-wider text-white leading-none">ECOHOOPS</span>
                <span className="font-bebas text-xl text-[#97B3D2] leading-none tracking-widest">JR</span>
              </div>
            </div>
            <p className="text-gray-500 max-w-xs">
              "Stop trying to run Professional Soccer.exe on a kid's brain." — The Belgium Philosophy
            </p>
          </div>

          <div>
            <h4 className="font-bebas text-2xl text-white mb-6 uppercase tracking-wider">The Details</h4>
            <ul className="text-gray-500 space-y-3 font-semibold">
              <li className="flex items-center gap-2"><Target size={16} /> Located in Mississauga</li>
              <li className="flex items-center gap-2"><Users size={16} /> Ages 5-10</li>
              <li className="flex items-center gap-2"><Trophy size={16} /> Boys & Girls</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bebas text-2xl text-white mb-6 uppercase tracking-wider">Stay Connected</h4>
            <div className="flex gap-4">
              {['FB', 'IG', 'TW'].map(s => (
                <a key={s} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#97B3D2] hover:text-[#0A0F14] transition-all font-bold">
                  {s}
                </a>
              ))}
            </div>
            <p className="mt-8 text-xs text-gray-600 uppercase tracking-[0.2em]">
              &copy; {new Date().getFullYear()} EcoHoops. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-[0.02] font-bebas text-[20vw] whitespace-nowrap leading-none select-none pointer-events-none">
        ECOHOOPS JR
      </div>
    </footer>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  return (
    <div className="bg-[#0A0F14] min-h-screen selection:bg-[#97B3D2] selection:text-[#0A0F14]">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Method />
      <Science />
      <Promise />
      <FAQ />
      <Footer />
      
      {/* Dynamic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] bg-[#97B3D2] opacity-[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#97B3D2] opacity-[0.02] rounded-full blur-[100px]" />
      </div>
    </div>
  );
};

export default App;
