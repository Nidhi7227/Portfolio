function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Firebase",
    "Python",
    "Java",
    "GitHub",
    "AWS"
  ];

  return (

    <section
      id="skills"
      className="bg-black text-white py-24 px-6"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-6">

          {skills.map((skill, index) => (

            <div
              key={index}
              className="bg-zinc-900 px-8 py-4 rounded-full text-lg hover:scale-105 transition duration-300 shadow-lg"
            >

              {skill}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;