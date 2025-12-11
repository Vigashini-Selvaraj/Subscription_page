
export default function HeroSection() {
  return (
    <section className="w-full h-[85vh] bg-black flex flex-col justify-center items-center text-white text-center pt-18 mt-10 px-4">
      
      {/* Main Heading */}
      <h1 className="text-8xl  pt-6 font-extrabold tracking-tight">
        OUR VISION
      </h1>

      {/* Subtitle */}
      <p className="text-3xl pt-4 max-w-2xl font-bold mt-6 text-gray-500">
        To create a seamless and affordable subscription experience that empowers every user to access premium content effortlessly.
      </p>

      {/* Gradient Button */}
      <button
        className="
          mt-10 px-10 p-10
          py-3
          text-lg
          font-semibold
          rounded-full
          shadow-xl
          bg-linear-to-r
          from-yellow-400
          to-orange-500
          hover:from-yellow-500
          hover:to-orange-600
          transition
        "
      >
        Start Watching Now
      </button>
    </section>
  );
}
