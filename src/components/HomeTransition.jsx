
import Hero from "./Hero";
import About from "./About";

export default function HomeTransition() {
  return (
    <div className="relative isolate w-full bg-[#050910]">

      {/* Sticky cinematic Hero */}
      <div
        className="
          sticky top-0 z-0 h-[100svh]
          motion-reduce:relative
        "
      >
        <Hero />
      </div>

      {/* Hero animation + final 3D view hold */}
      <div
        aria-hidden="true"
        className="
          h-[575svh]
          pointer-events-none
          motion-reduce:hidden
        "
      />

      {/* About slides upward over Hero */}
      <div
        className="
          relative z-10 w-full
          overflow-hidden
          rounded-t-[28px]
          bg-[#EEEAE1]
          shadow-[0_-20px_80px_rgba(0,0,0,0.15)]
          motion-reduce:rounded-none
        "
      >
        <About />
      </div>

    </div>
  );
}
