export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">

      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <h1 className="text-2xl font-bold tracking-wider">
          NB.
        </h1>

        <ul className="hidden md:flex gap-8 text-sm font-medium">

          <li>
            <a
              href="#about"
              className="hover:text-purple-400 transition"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="hover:text-purple-400 transition"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="hover:text-purple-400 transition"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="hover:text-purple-400 transition"
            >
              Contact
            </a>
          </li>

        </ul>

      </div>

    </nav>
  );
}