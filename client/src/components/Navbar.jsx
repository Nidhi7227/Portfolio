function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-black text-white shadow-lg z-50">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-2xl font-bold tracking-wide">
          Nidhya Sri
        </h1>

        <ul className="flex gap-8 text-lg">

          <a href="#">
            <li className="hover:text-gray-400 cursor-pointer">
              Home
            </li>
          </a>

          <a href="#about">
            <li className="hover:text-gray-400 cursor-pointer">
              About
            </li>
          </a>

          <a href="#skills">
            <li className="hover:text-gray-400 cursor-pointer">
              Skills
            </li>
          </a>

          <a href="#projects">
            <li className="hover:text-gray-400 cursor-pointer">
              Projects
            </li>
          </a>

          <a href="#contact">
  <li className="hover:text-gray-400 cursor-pointer">
    Contact
  </li>
</a>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;