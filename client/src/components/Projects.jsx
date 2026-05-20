function Projects() {

  const projects = [

    {
      title: "HeritageHub",
      description:
        "A crowdsourced historical tourism platform with Firebase Authentication, Maps integration, weather API, contributor system, dashboards, and admin verification.",

      tech: [
        "React",
        "Firebase",
        "MongoDB",
        "Node.js"
      ],

      github: "https://github.com/Nidhi7227/Heritage-Hub.git",
      live: "https://github.com/Nidhi7227/Heritage-Hub.git"
    },

    {
      title: "Trazy",
      description:
        "A food delivery app for college students featuring Razorpay integration, order tracking, delivery management, and role-based authentication.",

      tech: [
        "React",
        "Express.js",
        "MongoDB",
        "Razorpay"
      ],

      github: "https://github.com/Shaheen010507/trazy.git",
      live: "https://github.com/Shaheen010507/trazy.git"
    },

    {
      title: "Mental Health Monitor",
      description:
        "AI-based stress monitoring system using physiological data such as EEG, SpO2, and heart rate for real-time mental health analysis.",

      tech: [
        "Python",
        "Machine Learning",
        "IoT",
        "Data Analysis"
      ],

      github: "#",
      live: "#"
    }

  ];

  return (

    <section
      id="projects"
      className="bg-zinc-950 text-white py-24 px-6"
    >

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (

            <div
              key={index}
              className="bg-black rounded-3xl p-8 shadow-lg hover:-translate-y-3 transition duration-500"
            >

              <h3 className="text-3xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-6">

                {project.tech.map((tech, i) => (

                  <span
                    key={i}
                    className="bg-zinc-800 px-4 py-2 rounded-full text-sm"
                  >

                    {tech}

                  </span>

                ))}

              </div>

              <div className="flex gap-4 mt-8">

                <a
                  href={project.github}
                  className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition duration-300"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  className="border border-white px-5 py-2 rounded-full hover:bg-white hover:text-black transition duration-300"
                >
                  Live Demo
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;