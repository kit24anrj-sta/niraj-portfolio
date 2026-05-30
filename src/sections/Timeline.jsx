const timelineData = [
    {
      year: "2024",
      title: "IT Assistant - MMTH",
      description: "Working as an IT Assistant and supporting technical operations.",
    },
    {
      year: "2024",
      title: "ECHS Project Manager",
      description: "Managing project activities and resolving project-related issues.",
    },
    {
      year: "2024",
      title: "ISMT Food Fest Organizer",
      description: "Led a team of 40 members for the college food festival.",
    },
    {
      year: "2025",
      title: "Portfolio & Web Projects",
      description: "Building modern React applications and websites.",
    },
  ];
  
  export default function Timeline() {
    return (
      <section className="min-h-screen px-6 py-24">
        <div className="max-w-5xl mx-auto">
  
          <h2 className="text-5xl font-bold mb-16">
            My Journey
          </h2>
  
          <div className="space-y-8">
  
            {timelineData.map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-3xl bg-white/5 border border-white/10"
              >
                <p className="text-purple-400 font-semibold">
                  {item.year}
                </p>
  
                <h3 className="text-2xl font-bold mt-2">
                  {item.title}
                </h3>
  
                <p className="text-gray-400 mt-2">
                  {item.description}
                </p>
              </div>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }