
export default function Navbar() {
  return (
    <nav className="
      w-full h-26  bg-gray-900  text-white flex items-center justify-between px-10 fixed top-0 left-0 
      z-50 shadow-md
    ">
      
      {/* LOGO */}
      <h1 className="text-3xl font-extrabold">
        <span className="text-gray-100">Stream</span>
        <span className="text-yellow-400">Pro</span>
      </h1>

      {/* MENU */}
      <div className="flex items-center gap-10 text-lg font-medium">
        <a href="#" className="hover:text-yellow-400 transition">Home</a>
        <a href="#" className="hover:text-yellow-400 transition">TV Shows</a>
        <a href="#" className="hover:text-yellow-400 transition">Premium</a>

        {/* SUBSCRIBE BUTTON */}
        <button
          className="
            bg-yellow-400 
            text-black 
            font-semibold 
            px-6 
            py-2.5 
            rounded-full 
            hover:bg-yellow-500 
            transition
          "
        >
          SUBSCRIBE
        </button>
      </div>
    </nav>
  );
}
