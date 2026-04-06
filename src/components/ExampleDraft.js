"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";

const microFacts = [
  { emoji: "🎓", text: "#1 BSc in Finance, #2 BSc in CompSci → fluent in both business and code" },
  { emoji: "💡", text: "Built & sold an app (IP live in 🇬🇧 + 🇨🇦), mentoring a team of 10 along the way" },
  { emoji: "🧠", text: "Agile-obsessed and highly structured — Google Calendar is my second brain" },
  { emoji: "🤝", text: "Client-favorite developer at Kilona — I make an impact wherever I go" },
  { emoji: "🎨", text: "Always thinking one step ahead for the next iteration (Ai, automation, design)" },
  { emoji: "👩‍💻", text: "Quick to learn new technologies — from React Native to Django, Java, and beyond" },
];

export default function ExampleDraft() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="differentiators" className="py-12 2xl:py-16 relative">
      <div
        className="max-w-[90%] lg:max-w-[85%] xl:max-w-[80%] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12"
        ref={ref}
      >
        <motion.div
          className="text-center mb-12 2xl:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            What Makes Me Different
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pink-500 to-lime-500 mx-auto rounded-full mt-4 mb-4" />
          <p className="mt-6 text-zinc-400 text-lg md:text-xl text-center flex justify-center">
            Here’s a snapshot of how my journey shapes the way I build and ship products:
          </p>
        </motion.div>

        {/* Micro Facts */}
        <motion.div
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {microFacts.map((fact, index) => (
            <motion.div
              key={fact.text}
              className="bg-zinc-900/40 border border-zinc-800 rounded-2xl px-5 py-4 flex items-start gap-3 hover:border-pink-500/40 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.45 + index * 0.07 }}
            >
              <span className="text-2xl">{fact.emoji}</span>
              <p className="text-sm text-zinc-300 leading-relaxed">{fact.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}