export function HomePage() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#080908] text-white">
      {/* Matte black base with subtle corner lime-green atmospheric glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 52% at 100% 0%, rgba(196, 228, 28, 0.30) 0%, rgba(118, 140, 14, 0.13) 34%, transparent 72%), radial-gradient(ellipse 44% 50% at 0% 100%, rgba(186, 218, 24, 0.25) 0%, rgba(108, 128, 12, 0.11) 34%, transparent 70%), linear-gradient(180deg, #070807 0%, #090b08 55%, #070807 100%)",
        }}
      />

      <div className="relative z-10 flex min-h-screen w-full flex-col justify-center gap-12 px-8 pt-24 pb-12 lg:flex-row lg:items-center lg:px-12">
        {/* Left: Hero Copy */}
        <div className="relative z-10 flex w-full flex-col items-start text-left">
          <p
            className="mb-5 text-[12px] font-semibold tracking-[0.28em] text-[#c8e61e] uppercase hero-fade-in"
            style={{ animationDelay: "0.15s" }}
          >
            Explore the Future
          </p>

          {/* Headline with vertical lime accent line */}
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-4 top-1 bottom-1 hidden w-px bg-gradient-to-b from-transparent via-[#c8e61e]/65 to-transparent sm:block"
            />
            <h1
              className="font-[Orbitron] text-[clamp(2.15rem,4.4vw,4.25rem)] font-black leading-[1.02] tracking-tight text-white hero-fade-in"
              style={{ animationDelay: "0.3s" }}
            >
              <span className="block sm:whitespace-nowrap">BEYOND DEPTH.</span>
              <span className="block sm:whitespace-nowrap text-[#c8e61e]">
                BEYOND <span className="mr-[0.07em]">L</span>IMITS.
              </span>
            </h1>
          </div>

          <p
            className="mt-7 max-w-md text-[15px] font-light leading-[1.65] text-neutral-300 sm:text-[16px] hero-fade-in"
            style={{ animationDelay: "0.45s" }}
          >
<<<<<<< HEAD
            Advanced Autonomous Underwater Vehicles
            <br className="hidden sm:inline" />{" "}
            engineered for stability and built for exploration.
=======
            Advanced Autonomous Underwater Vehicles{" "}
            <br className="hidden sm:block" />
            Engineered for Stability. Built for Exploration.
>>>>>>> 5a306b4792e127c29d083a5c3112db5c14173868
          </p>

          {/* Action Buttons */}
          <div
            className="mt-9 flex flex-wrap items-center gap-4 hero-fade-in"
            style={{ animationDelay: "0.6s" }}
          >
            <a
              href="#dhruva-design"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#c8e61e] px-7 py-3 text-[13px] font-semibold tracking-wide text-black transition-all duration-300 hover:bg-[#d8f335]"
            >
              View Dhruva 1
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>

            <button
              type="button"
              className="group inline-flex items-center gap-2.5 rounded-lg border border-[#c8e61e]/40 bg-black/30 px-6 py-3 text-[13px] font-medium tracking-wide text-white transition-all duration-300 hover:border-[#c8e61e] hover:bg-[#c8e61e]/10"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#c8e61e] text-[#c8e61e] transition-colors duration-300 group-hover:bg-[#c8e61e] group-hover:text-black">
                <svg className="ml-0.5 h-2.5 w-2.5" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              </span>
              Watch Demo
            </button>
          </div>
        </div>

        {/* Right: Vehicle Showcase (dhruvanew-clean.png has arc removed, keeps reflection) */}
        <div className="pointer-events-none relative flex w-full max-w-xl items-center justify-center lg:absolute lg:right-0 lg:top-1/2 lg:z-0 lg:w-[46%] lg:max-w-[740px] lg:-translate-y-1/2 hero-slide-right">
          {/* Soft ambient glow behind vehicle to blend seamlessly with background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-6%] -top-[6%] bottom-[6%] rounded-full bg-[radial-gradient(ellipse_at_58%_48%,rgba(200,230,30,0.16)_0%,rgba(200,230,30,0.05)_45%,transparent_72%)] blur-2xl"
          />

          <img
            src="/vehicles/dhruvanew-clean.png"
            alt="Dhruva 1 AUV"
            className="relative z-10 w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
