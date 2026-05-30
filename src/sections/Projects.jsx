const projects = [
    {
      title: "ECHS Project",
      description:
        "Managed healthcare system operations, issue resolution, and project coordination.",
      tech: ["Management", "Supervision", "Operations"],
    },
    {
      title: "Task Management Web Application",
      description:
        "Building a Kanban-style board highlights both frontend and backend proficiency.",
      tech: ["React", "Tailwind", "Vue","Node.js"],
    },
  ];
  
  export default function Projects() {
    return (
      <section
        id="projects"
        className="min-h-screen px-6 py-24"
      >
        <div className="max-w-6xl mx-auto">
  
          <p className="text-purple-400 uppercase tracking-widest mb-4">
            Portfolio
          </p>
  
          <h2 className="text-4xl md:text-6xl font-bold mb-12">
            Featured Projects
          </h2>
  
          <div className="grid md:grid-cols-2 gap-8">
  
            {projects.map((project, index) => (
              <div
                key={index}
                className="
                  group
                  p-8
                  rounded-3xl
                  bg-white/5
                  backdrop-blur-lg
                  border
                  border-white/10
                  hover:border-purple-500
                  hover:-translate-y-3
                  transition-all
                  duration-500
                "
              >
                <h3 className="text-2xl font-bold mb-4">
                  {project.title}
                </h3>
  
                <p className="text-gray-400 mb-6">
                  {project.description}
                </p>
  
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="
                        px-3
                        py-1
                        rounded-full
                        text-sm
                        bg-purple-500/20
                        border
                        border-purple-500/20
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>
  
                <button
                  className="
                    px-5
                    py-2
                    rounded-full
                    bg-white
                    text-black
                    font-semibold
                  "
                >
                  View Project
                </button>
              </div>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }