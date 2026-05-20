function About() {
  return (

    <section
      id="about"
      className="bg-zinc-950 text-white py-24 px-6"
    >

      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold mb-12 text-center">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>

            <p className="text-gray-400 text-lg leading-8">

              I am a Computer Science undergraduate passionate about
              full-stack development, AI-driven applications, and
              solving real-world problems through technology.

              I enjoy building scalable web applications using React,
              Node.js, MongoDB, Firebase, and cloud technologies.

              My interests include AI, IoT systems, backend
              architecture, and modern frontend development.

            </p>

          </div>

          <div className="space-y-6">

            <div className="bg-black p-6 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-semibold">
                Education
              </h3>

              <p className="text-gray-400 mt-2">
                B.E. Computer Science and Engineering
              </p>

              <p className="text-gray-500">
                Chennai Institute of Technology
              </p>

              <p className="text-gray-500">
                CGPA: 8.5
              </p>
            </div>

            <div className="bg-black p-6 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-semibold">
                Interests
              </h3>

              <p className="text-gray-400 mt-2">
                Full Stack Development • AI/ML • IoT • Cloud Computing
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;