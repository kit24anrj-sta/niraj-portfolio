import { useState } from "react";
import { motion } from "framer-motion";

import { FaReact, FaNodeJs } from "react-icons/fa";
import {
  SiMongodb,
  SiTailwindcss,
  SiJavascript,
} from "react-icons/si";

import profile from "../assets/images/profile.png";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (e) => {
    const x = (e.clientX - window.innerWidth / 2) / 50;
    const y = (e.clientY - window.innerHeight / 2) / 50;

    setMousePosition({ x, y });
  };

  const techIcons = [
    {
      icon: <FaReact size={55} />,
      color: "text-cyan-400",
      finalX: -180,
      finalY: -50,
      depth: 1.2,
    },
    {
      icon: <SiMongodb size={55} />,
      color: "text-green-400",
      finalX: 180,
      finalY: -50,
      depth: 1.8,
    },
    {
      icon: <FaNodeJs size={55} />,
      color: "text-green-500",
      finalX: -120,
      finalY: 140,
      depth: 2.2,
    },
    {
      icon: <SiTailwindcss size={55} />,
      color: "text-sky-400",
      finalX: 120,
      finalY: 140,
      depth: 2.8,
    },
    
  ];

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950 via-black to-cyan-950" />

      {/* Grid */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Purple Glow */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />

      {/* Cyan Glow */}
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl" />

      {/* Hero Content */}
      <div className="relative z-20 flex flex-col items-center">

        {/* Profile + Icons Container */}
        <div className="relative flex items-center justify-center">

          {/* Profile Image */}
          <motion.img
            src={profile}
            alt="Niraj Bhatta"
            initial={{
              scale: 0,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            className="
              w-44
              h-44
              md:w-60
              md:h-60
              rounded-full
              object-cover
              border-4
              border-white/20
              shadow-[0_0_60px_rgba(168,85,247,0.5)]
              z-20
            "
          />

          {/* Tech Icons */}
          {techIcons.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                x: 0,
                y: 0,
                scale: 0,
                opacity: 0,
              }}
              animate={{
                x: item.finalX + mousePosition.x * item.depth,
                y: item.finalY + mousePosition.y * item.depth,
                scale: 1,
                opacity: 1,
              }}
              transition={{
                duration: 1.6,
                delay: 0.5 + index * 0.2,
                ease: "easeOut",
              }}
              className={`absolute ${item.color}`}
            >
              <motion.div
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3 + index,
                  ease: "easeInOut",
                }}
              >
                {item.icon}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Name */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 60,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 1.4,
            duration: 1,
          }}
          className="mt-10 text-5xl md:text-8xl font-bold text-center"
        >
          Niraj Bhatta
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 1.8,
          }}
          className="mt-4 text-xl text-gray-300 text-center"
        >
          Full-Stack Developer • Project Manager • Entrepreneur
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1 }}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >
          <button
            className="
              px-8
              py-4
              bg-white
              text-black
              rounded-full
              font-semibold
              hover:scale-105
              transition
            "
          >
            Explore My Work
          </button>

          <button
            className="
              px-8
              py-4
              border
              border-white/20
              rounded-full
              hover:bg-white
              hover:text-black
              transition
            "
          >
            Download Resume
          </button>
        </motion.div>

      </div>
    </section>
  );
}