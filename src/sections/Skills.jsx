import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  "React",
  "JavaScript",
  "Node.js",
  "MongoDB",
  "Tailwind CSS",
  "GSAP",
  "Framer Motion",
  "Project Management",
];

export default function Skills() {
  const skillsRef = useRef(null);

  useEffect(() => {
    const cards = gsap.utils.toArray(".skill-card");

    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 80,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  return (
    <section
      ref={skillsRef}
      id="skills"
      className="min-h-screen px-6 py-24 flex flex-col justify-center"
    >
      <div className="max-w-6xl mx-auto w-full">
        <p className="text-purple-400 uppercase tracking-widest mb-4">
          Skills
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mb-12">
          Technologies & Expertise
        </h2>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="
                skill-card
                p-8
                rounded-3xl
                bg-white/5
                backdrop-blur-lg
                border
                border-white/10
                hover:border-purple-500
                hover:-translate-y-2
                hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]
                transition-all
                duration-300
                cursor-pointer
              "
            >
              <h3 className="text-xl font-semibold">
                {skill}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}