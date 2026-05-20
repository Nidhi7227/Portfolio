function Hero() {
  return (

    <section className="h-screen bg-black text-white flex items-center justify-center">

      <div className="text-center px-6">

        <p className="text-gray-400 text-xl mb-4">
          Hello, I'm
        </p>

        <h1 className="text-6xl md:text-8xl font-bold">
          Nidhya Sri
        </h1>

        <p className="mt-6 text-gray-400 text-lg md:text-2xl">
          Full Stack Developer | AI Enthusiast | Problem Solver
        </p>

        <div className="mt-10 flex justify-center gap-6 flex-wrap">

          <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition duration-300">
            View Projects
          </button>

          <button className="border border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition duration-300">
            Contact Me
          </button>
        <a
  href="/resume.pdf"
  download
  className="border border-gray-500 px-6 py-3 rounded-full hover:bg-gray-700 transition duration-300"
>
  Download Resume
</a>
        </div>

      </div>

    </section>

  );
}

export default Hero;