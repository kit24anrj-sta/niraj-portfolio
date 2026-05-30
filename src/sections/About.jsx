import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      aboutRef.current,
      {
        opacity: 0,
        y: 100,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <section
      ref={aboutRef}
      id="about"
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-5xl">
        <p className="text-purple-400 uppercase tracking-widest mb-4">
          About Me
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mb-8">
          Building Digital Experiences &
          <br />
          Managing Impactful Projects
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed">
          I am Niraj Bhatta, an IT professional, developer, and project
          manager passionate about creating modern web applications and
          leading successful projects. I enjoy combining technology,
          design, and business thinking to solve real-world problems.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500 transition-all duration-300">
            <h3 className="text-3xl font-bold">10+</h3>
            <p className="text-gray-400">Projects</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500 transition-all duration-300">
            <h3 className="text-3xl font-bold">3+</h3>
            <p className="text-gray-400">Years Experience</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500 transition-all duration-300">
            <h3 className="text-3xl font-bold">15+</h3>
            <p className="text-gray-400">Team Members</p>
          </div>

          <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-purple-500 transition-all duration-300">
            <h3 className="text-3xl font-bold">100%</h3>
            <p className="text-gray-400">Commitment</p>
          </div>
        </div>
      </div>
    </section>
  );
}