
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
  Scale,
  Heart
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
    <path 
      d="M200 215 L 205 225 L 215 222 L 212 232 L 222 238 L 210 240 L 212 252 L 200 245 L 188 252 L 190 240 L 178 238 L 188 232 L 185 222 L 195 225 Z" 
      fill="currentColor" 
    />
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

  const handleRegister = () => {
    document.getElementById('footer-cta')?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group">
          <EcoHoopsLogo className="w-14 h-14 md:w-16 md:h-16 text-[#97B3D2] group-hover:scale-110 transition-transform" />
          <div className="flex flex-col">
            <span className="font-bebas text-2xl md:text-3xl tracking-wider text-white leading-none uppercase">ECOHOOPS</span>
            <span className="font-bebas text-lg md:text-xl text-[#97B3D2] leading-none tracking-widest uppercase">Junior</span>
          </div>
        </a>

        <div className="hidden md:block">
          <button 
            onClick={handleRegister}
            className="bg-[#97B3D2] text-[#0A0F14] px-10 py-3 rounded-full hover:bg-white transition-all transform hover:scale-105 active:scale-95 font-bebas text-2xl tracking-wider shadow-[0_0_20px_rgba(151,179,210,0.4)]"
          >
            REGISTER NOW
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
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
            <div className="p-8">
              <button 
                onClick={handleRegister}
                className="w-full bg-[#97B3D2] text-[#0A0F14] py-4 rounded-xl font-bebas text-3xl uppercase"
              >
                Register For EcoHoops
              </button>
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
          className="font-bebas text-6xl md:text-[10rem] leading-[0.85] mb-6 text-white text-shadow-neon"
        >
          BASKETBALL PRACTICE SHOULDN'T LOOK LIKE <span className="text-[#97B3D2]">TIM HORTONS AT 8AM.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto"
        >
          For boys and girls — including a <span className="text-white font-bold">dedicated All Girls program.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <button 
            onClick={() => document.getElementById('footer-cta')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-[#0A0F14] font-bebas text-3xl px-12 py-4 rounded-sm hover:bg-[#97B3D2] transition-all transform hover:-translate-y-1 shadow-xl flex items-center gap-4 mx-auto group"
          >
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
      title: "The Airport Problem",
      icon: <Target className="text-[#97B3D2]" size={32} />,
      content: "The court is too big. For a kid, a full court feels like running from Toronto to Montreal just to shoot once. They spend the whole game running — not playing."
    },
    {
      title: "The Ghost Problem",
      icon: <Flame className="text-[#97B3D2]" size={32} />,
      content: "In a 5v5 game, the average child touches the ball twice in an hour. You can't learn to paint if you never touch the brush."
    },
    {
      title: "The Complexity Problem",
      icon: <Brain className="text-[#97B3D2]" size={32} />,
      content: "They're still trying to remember not to eat the gym floor. They cannot handle a 2-3 Zone Defense. This isn't coaching; it's a track meet."
    }
  ];

  return (
    <section id="problem" className="py-24 px-6 bg-[#0D1219]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="inline-block bg-[#97B3D2] text-[#0A0F14] font-bold px-3 py-1 rounded-sm mb-4 text-xs uppercase tracking-widest">The "Mini-Adult" Myth</div>
          <h2 className="font-bebas text-5xl md:text-7xl mb-4 uppercase leading-none">WHAT NOBODY TELLS YOU <br/><span className="text-[#97B3D2]">BEFORE YOU SIGN UP</span></h2>
          <p className="text-gray-400 max-w-2xl text-lg italic leading-relaxed">
            They think a 7-year-old is just a 30-year-old man who shrank in the dryer. This is false. Kids are running a completely different operating system.
          </p>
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
          <p className="text-xl text-white italic">"Trying to run NBA_Playbook.exe on a 6-year-old's brain produces a kid who wants to quit."</p>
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
          <h2 className="font-bebas text-5xl md:text-7xl mb-8 leading-none uppercase">THE "WE SUCK" MOMENT <br/><span className="text-[#97B3D2]">THAT CHANGED EVERYTHING</span></h2>
          
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              In the year 2000, Belgium was ranked <span className="text-white font-bold italic">#66 in the world</span> at soccer. Not because they lacked talent — because they were forcing kids to play the adult game.
            </p>
            <p>
              A visionary named <span className="text-white font-bold italic text-[#97B3D2]">Kris Van Der Haegen</span> flipped the script. He recognized one biological truth: 5-year-olds are egocentric. They don't want to pass. They want the ball.
            </p>
            <div className="glass p-6 border-l-4 border-[#97B3D2]">
              <p className="text-white font-semibold italic">"My son scored 4 goals today. Last year he didn't score one."</p>
              <p className="text-sm text-gray-400 mt-2">— Text from a parent after Belgium switched to 2v2.</p>
            </div>
            <p className="font-bebas text-3xl text-white mt-8 uppercase tracking-widest">
              Belgium went from #66 in the world to <span className="text-[#97B3D2]">#1.</span>
            </p>
            <p className="font-semibold text-white">
              EcoHoops is the only program applying this World #1 methodology to basketball.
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
            alt="Belgium Methodology Visualized"
          />
          <div className="absolute bottom-10 left-10 z-20 glass p-6 rounded-xl border-[#97B3D2]/50">
             <div className="text-[#97B3D2] font-bebas text-4xl italic">EGOCENTRIC ISN'T AN INSULT.</div>
             <div className="text-xs uppercase tracking-widest text-gray-400">IT'S A BIOLOGICAL FACT.</div>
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
      format: "1v1 (The sounds)",
      desc: "Pure exploration until dribbling isn't something they think about — it's something they just do. That's fluency in its earliest form.",
      goal: "Pure ball mastery. No teammates. Just exploration."
    },
    {
      id: "BAND 2", 
      title: "THE ROOKIE HOOPERS",
      age: "Ages 7–8",
      format: "2v2 (The words)",
      desc: "Suddenly every touch on the ball comes with a real decision — pass or go? In 2v2 there's nowhere to hide. You decide.",
      goal: "Stress-testing fluency with the first teammates."
    },
    {
      id: "BAND 3",
      title: "THE HOOPERS",
      age: "Ages 9–10",
      format: "3v3 (The sentences)",
      desc: "The game starts to speak back. They've developed enough fluency to read the game and respond. Basketball becomes a language.",
      goal: "Reading the game and responding with sentences."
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
               <div className="text-[#97B3D2] font-bebas text-2xl mb-2 italic">{band.id}</div>
               <div className="glass p-10 rounded-3xl border-white/5 flex-grow group hover:border-[#97B3D2]/50 transition-all flex flex-col">
                  <div className="text-3xl font-bebas mb-1 text-white uppercase">{band.title}</div>
                  <div className="text-sm font-semibold text-[#97B3D2] mb-6 tracking-widest uppercase">{band.age}</div>
                  
                  <div className="flex-grow">
                    <div className="bg-white/5 p-4 rounded-xl mb-6">
                      <span className="text-xs uppercase text-gray-400 block mb-1">Analogy</span>
                      <span className="text-xl font-bold italic">{band.format}</span>
                    </div>
                    <p className="text-gray-400 mb-8 leading-relaxed italic">"{band.desc}"</p>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <span className="text-xs uppercase text-[#97B3D2] block mb-1">Fluency Level</span>
                    <span className="text-lg font-bebas text-white uppercase">{band.goal}</span>
                  </div>
               </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center text-gray-500 font-medium italic uppercase tracking-widest text-xs">
          "Basketball is a language. Let them speak it."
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
            <h2 className="font-bebas text-6xl md:text-7xl leading-none">THE SCIENCE, <br/><span className="text-[#97B3D2]">MADE USEFUL.</span></h2>
          </div>
          <div className="text-right">
             <div className="flex items-center gap-2 justify-end text-[#97B3D2] font-bold mb-1">
               <TrendingUp size={20} /> 
               <span>DATA-DRIVEN DEVELOPMENT</span>
             </div>
             <p className="text-gray-400">Why most programs accidentally ruin your kid's shot.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass p-10 rounded-3xl relative overflow-hidden group">
            <h3 className="font-bebas text-4xl mb-6 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-[#97B3D2] text-[#0A0F14] flex items-center justify-center font-bold italic">1</span>
              THE EQUIPMENT PROBLEM
            </h3>
            <div className="space-y-6 relative z-10">
              <p className="text-gray-400 leading-relaxed italic text-lg">
                "Heavy balls force kids to heave from the hip, and that motion gets hardwired."
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <span className="text-[#97B3D2] block font-bold mb-1">Size 5 Balls</span>
                  <p className="text-xs text-gray-400">Correct size for a kid's hand.</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                  <span className="text-[#97B3D2] block font-bold mb-1">8-Foot Hoops</span>
                  <p className="text-xs text-gray-400">Because your 7-year-old isn't LeBron.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-10 rounded-3xl relative overflow-hidden group">
            <h3 className="font-bebas text-4xl mb-6 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-[#97B3D2] text-[#0A0F14] flex items-center justify-center font-bold italic">2</span>
              THE BIRTHDAY PROBLEM
            </h3>
            <div className="space-y-6 relative z-10">
              <p className="text-gray-400 leading-relaxed text-lg italic">
                "A January baby is often 6 inches taller than a December baby. Most programs group by birthday — we group by body."
              </p>
              <div className="bg-[#97B3D2]/10 p-6 rounded-xl border border-[#97B3D2]/30">
                <p className="text-white font-bold uppercase tracking-widest mb-1 text-sm">Bio-Banding</p>
                <p className="text-sm text-gray-400">It's the difference between a kid who thrives and a kid who disappears. No kid gets crushed. No kid gets bored.</p>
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
    { title: "Kids Come First", body: "If it feeds the adult's ego but hurts the kid, we don't do it. Full stop." },
    { title: "Mistakes Are the Curriculum", body: "If they aren't messing up, they aren't learning. We protect that environment." },
    { title: "Mental Health Matters", body: "No yelling. No shaming. No public embarrassment. Just coaching." },
    { title: "No Lap Lines", body: "Waiting in line is for Tim Hortons. Not here." }
  ];

  return (
    <section className="py-24 px-6 relative bg-black">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-6">
          <ShieldCheck className="text-[#97B3D2]" />
          <span className="uppercase tracking-[0.3em] font-bold text-sm">Our Sacred Code</span>
        </div>
        <h2 className="font-bebas text-7xl md:text-9xl mb-12 uppercase text-white leading-none">THE PARENT <br/><span className="text-[#97B3D2]">PROMISE</span></h2>
        
        <div className="grid md:grid-cols-2 gap-6 text-left">
           {promises.map((p, i) => (
             <motion.div 
               key={i}
               whileInView={{ opacity: 1, x: 0 }}
               initial={{ opacity: 0, x: -20 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="glass p-8 rounded-2xl flex gap-6 items-start group hover:border-[#97B3D2]/50 transition-all"
             >
               <CheckCircle2 className="text-[#97B3D2] flex-shrink-0 mt-1" />
               <div>
                  <h4 className="font-bebas text-3xl mb-2 text-white group-hover:text-[#97B3D2] transition-colors uppercase tracking-wider">{p.title}</h4>
                  <p className="text-gray-400 font-medium leading-relaxed">{p.body}</p>
               </div>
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
      q: "Isn't basketball a team sport?",
      a: "It is. And that's exactly why we build the individual first. You can't be a great teammate if you can't control your own body and the ball."
    },
    {
      q: "My kid plays in a 5v5 league. Should I pull them out?",
      a: "Watch their next game. Count the seconds they actually touch the ball. If it's under 60 seconds, they aren't playing basketball — they're doing cardio in a jersey. Come here and they'll touch the ball more in one hour than they do all season."
    },
    {
      q: "Will they play real games?",
      a: "They'll play real games. The same ones kids have been playing on driveways and playgrounds for decades — 1v1, 2v2, 3v3 — before adults decided that was too simple."
    }
  ];

  return (
    <section id="faq" className="py-24 px-6 bg-[#0D1219]">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-bebas text-6xl text-center mb-16 uppercase leading-none">THE REAL <br/><span className="text-[#97B3D2]">QUESTIONS</span></h2>
        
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
    <footer id="footer-cta" className="bg-[#0A0F14] pt-24 pb-12 px-6 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        <h2 className="font-bebas text-6xl md:text-8xl mb-8 leading-none uppercase">READY TO STOP WATCHING <br/><span className="text-[#97B3D2]">AND START DEVELOPING?</span></h2>
        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed">
          We don't build robots. We build kids who actually want to come back next week because they're touching the ball, improving every session, and loving every minute of it.
        </p>
        
        <button className="bg-[#97B3D2] text-[#0A0F14] font-bebas text-4xl px-16 py-6 rounded-sm hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(151,179,210,0.3)] mb-20">
          REGISTER FOR ECOHOOPS JR.
        </button>

        <div className="grid md:grid-cols-3 gap-12 text-left pt-16 border-t border-white/5">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <EcoHoopsLogo className="w-16 h-16 text-[#97B3D2]" />
              <div className="flex flex-col">
                <span className="font-bebas text-3xl tracking-wider text-white leading-none uppercase">ECOHOOPS</span>
                <span className="font-bebas text-xl text-[#97B3D2] leading-none tracking-widest uppercase">Junior</span>
              </div>
            </div>
            <p className="text-gray-500 max-w-xs font-medium italic">
              "Basketball is a language. Let them speak it."
            </p>
          </div>

          <div>
            <h4 className="font-bebas text-2xl text-white mb-6 uppercase tracking-wider">The Details</h4>
            <ul className="text-gray-500 space-y-3 font-semibold uppercase text-sm tracking-widest">
              <li className="flex items-center gap-2 text-white"><Target size={16} className="text-[#97B3D2]" /> Mississauga, ON</li>
              <li className="flex items-center gap-2"><Users size={16} className="text-[#97B3D2]" /> Ages 5-10</li>
              <li className="flex items-center gap-2"><Heart size={16} className="text-[#97B3D2]" /> Boys, Girls & All Girls Stream</li>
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
              &copy; {new Date().getFullYear()} EcoHoops Basketball. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 opacity-[0.02] font-bebas text-[20vw] whitespace-nowrap leading-none select-none pointer-events-none">
        LET THEM SPEAK
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <div className="bg-[#0A0F14] min-h-screen selection:bg-[#97B3D2] selection:text-[#0A0F14] overflow-x-hidden">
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
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] bg-[#97B3D2] opacity-[0.01] rounded-full blur-[150px]" />
      </div>
    </div>
  );
};

export default App;
