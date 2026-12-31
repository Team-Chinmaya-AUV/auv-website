import {
    Waves,
    Anchor,
    FlaskConical,
    Radio,
    Boxes,
    Feather,
    ShieldCheck,
    Wrench,
    Fan,
    Box,
    Crosshair,
    Navigation,
} from "lucide-react";

export function DhruvaDetailsPage() {
    return (
        <div className="bg-[#f5f5f5] text-black">

            {/* ── Dhruva Hero Showcase ── */}
            <section id="dhruva-top" className="relative min-h-screen w-full overflow-hidden bg-[#080908] font-['Inter']">
                {/* Matte black base with subtle corner lime-green atmospheric glows */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse 46% 52% at 100% 0%, rgba(196, 228, 28, 0.30) 0%, rgba(118, 140, 14, 0.13) 34%, transparent 72%), radial-gradient(ellipse 44% 50% at 0% 100%, rgba(186, 218, 24, 0.25) 0%, rgba(108, 128, 12, 0.11) 34%, transparent 70%), linear-gradient(180deg, #070807 0%, #090b08 55%, #070807 100%)",
                    }}
                />

                {/* Huge Background Typography */}
                <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none z-10 w-full text-center overflow-visible flex justify-center items-start h-screen"
                    style={{
                        maskImage: "linear-gradient(to bottom, black 15%, transparent 70%)",
                        WebkitMaskImage: "linear-gradient(to bottom, black 15%, transparent 70%)"
                    }}
                >
                    <h1
                        className="text-[26vw] font-bold tracking-[0.02em] text-white/20 leading-none select-none font-['Antonio'] inline-block uppercase"
                        style={{ transform: "scale(1, 1.5)", transformOrigin: "top center" }}
                    >
                        DHRUVA 1
                    </h1>
                </div>

                {/* Main Grid Container */}
                <div className="relative z-30 mx-auto grid h-screen max-w-[1600px] grid-cols-1 md:grid-cols-[40%_60%] items-center px-6 pt-24 pb-64 md:px-[60px] md:pt-0 md:pb-0">

                    {/* Left Panel */}
                    <div className="flex flex-col justify-center">
                        <p className="mb-4 text-[18px] font-bold uppercase tracking-[0.18em] text-white">
                            Autonomous
                            <br />
                            Underwater
                            <br />
                            Vehicle
                        </p>

                        <div className="mb-6 h-[2px] w-[50px] bg-white" />

                        <p className="mb-8 md:mb-12 max-w-sm text-[18px] leading-[1.8] text-white/75">
                            Engineered to explore. Built to endure. Designed to discover.
                        </p>

                        <div className="flex flex-col gap-4 sm:flex-row">
                            <button
                                onClick={() => document.getElementById('dhruva-core-section')?.scrollIntoView({ behavior: 'smooth' })}
                                className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#c8e61e] px-8 py-4 text-[13px] font-bold tracking-widest text-[#0b1623] transition-all duration-300 hover:bg-[#d8f335] text-center"
                            >
                                EXPLORE DESIGN
                                <svg
                                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Right Panel (3D Showcase Image) */}
                    <div className="relative z-40 hidden md:flex h-full items-center justify-center">
                        <div className="relative w-[92%] translate-x-[-3%] translate-y-[-2%] drop-shadow-[0_20px_50px_rgba(196,228,28,0.16)]">
                            <img
                                src="/vehicles/dhruva1.png"
                                alt="Dhruva 1 AUV"
                                className="w-full object-contain animate-[float_8s_ease-in-out_infinite]"
                                style={{
                                    filter: "drop-shadow(0 0 40px rgba(255,255,255,0.08))"
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Bottom Stats Row */}
                <div className="absolute bottom-[30px] left-1/2 z-40 w-[90%] -translate-x-1/2 border-t border-white/10 pt-6">
                    <div className="grid grid-cols-2 xl:grid-cols-4 gap-y-4 divide-x divide-white/10">

                        {/* Stat 1: Depth */}
                        <div className="flex flex-col items-center justify-center px-4 md:flex-row md:items-start md:justify-start md:gap-4 2xl:px-8">
                            <div className="flex h-12 w-12 items-center justify-center text-white/50">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.6 2 5 2 2.3 0 2.3-2 5-2 1.3 0 1.9.5 2.5 1" />
                                    <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.6 2 5 2 2.3 0 2.3-2 5-2 1.3 0 1.9.5 2.5 1" />
                                    <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.6 2 5 2 2.3 0 2.3-2 5-2 1.3 0 1.9.5 2.5 1" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/50">Depth Rating</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-[42px] font-bold leading-none text-white xl:text-[54px]">300</span>
                                    <span className="text-[12px] font-bold uppercase tracking-widest text-white/50">Meters</span>
                                </div>
                            </div>
                        </div>

                        {/* Stat 2: Endurance */}
                        <div className="flex flex-col items-center justify-center px-4 md:flex-row md:items-start md:justify-start xl:justify-center md:gap-4 2xl:px-8">
                            <div className="flex h-12 w-12 items-center justify-center text-white/50">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <polyline points="12 6 12 12 16 14" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/50">Endurance</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-[42px] font-bold leading-none text-white xl:text-[54px]">4+</span>
                                    <span className="text-[12px] font-bold uppercase tracking-widest text-white/50">Hours</span>
                                </div>
                            </div>
                        </div>

                        {/* Stat 3: Payload */}
                        <div className="flex flex-col items-center justify-center px-4 md:flex-row md:items-start md:justify-start xl:justify-center md:gap-4 2xl:px-8">
                            <div className="flex h-12 w-12 items-center justify-center text-white/50">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M6 19v-3" />
                                    <path d="M10 19v-3" />
                                    <path d="M14 19v-3" />
                                    <path d="M18 19v-3" />
                                    <path d="M8 11V9c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v2" />
                                    <path d="M2 11h20v8c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2v-8z" />
                                    <circle cx="12" cy="15" r="1" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/50">Payload</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-[42px] font-bold leading-none text-white xl:text-[54px]">1.5</span>
                                    <span className="text-[12px] font-bold uppercase tracking-widest text-white/50">KG</span>
                                </div>
                            </div>
                        </div>

                        {/* Stat 4: Top Speed */}
                        <div className="flex flex-col items-center justify-center px-4 md:flex-row md:items-start md:justify-start xl:justify-end md:gap-4 2xl:px-8">
                            <div className="flex h-12 w-12 items-center justify-center text-white/50">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 2v4" />
                                    <path d="m4.9 4.9 2.9 2.9" />
                                    <path d="M2 12h4" />
                                    <path d="m4.9 19.1 2.9-2.9" />
                                    <path d="M12 22v-4" />
                                    <path d="m19.1 19.1-2.9-2.9" />
                                    <path d="M22 12h-4" />
                                    <path d="m19.1 4.9-2.9 2.9" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/50">Top Speed</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-[42px] font-bold leading-none text-white xl:text-[54px]">3.5</span>
                                    <span className="text-[12px] font-bold uppercase tracking-widest text-white/50">Knots</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Right Scroll Indicator */}
                <div className="absolute top-1/2 right-[30px] z-50 hidden md:flex -translate-y-1/2 flex-col items-center gap-4 text-white/50">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] [writing-mode:vertical-rl] rotate-180">Scroll</span>
                    <div className="h-2 w-2 rounded-full border border-white/50" />
                </div>

            </section>

            {/* Transparent Core Section */}
            <section
                id="dhruva-core-section"
                className="relative w-full overflow-hidden bg-[#080908] text-white"
            >
                {/* Matte black base with subtle lime-green atmospheric glows */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse 42% 48% at 0% 0%, rgba(196, 228, 28, 0.16) 0%, rgba(118, 140, 14, 0.06) 38%, transparent 72%), radial-gradient(ellipse 46% 52% at 100% 100%, rgba(186, 218, 24, 0.20) 0%, rgba(108, 128, 12, 0.08) 36%, transparent 72%), linear-gradient(180deg, #070807 0%, #090b08 55%, #070807 100%)",
                    }}
                />

                <div className="relative z-10 mx-auto grid max-w-[1800px] grid-cols-1 items-center gap-12 px-6 py-20 md:px-16 md:py-28 lg:grid-cols-2">
                    {/* Left Image */}
                    <div className="relative flex justify-center">
                        {/* Subtle ambient glow behind the acrylic hull */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-[6%] inset-y-[12%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,230,30,0.16)_0%,rgba(200,230,30,0.04)_48%,transparent_74%)] blur-3xl"
                        />
                        <img
                            src="/vehicles/core.webp"
                            alt="Pressure Hull"
                            className="relative z-10 w-full max-w-[900px] object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.75)]"
                        />
                    </div>

                    {/* Right Content */}
                    <div>
                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#c8e61e]">
                            DESIGN EXCELLENCE
                        </p>

                        <h2 className="mb-8 font-['Inter'] text-5xl font-black leading-tight text-white md:text-6xl">
                            Designed Around
                            <br />
                            a <span className="text-[#c8e61e]">Transparent Core</span>
                        </h2>

                        <p className="mb-12 max-w-xl text-lg leading-relaxed text-neutral-300/90">
                            The modular acrylic pressure hull forms the heart of DHRUVA,
                            protecting mission-critical electronics while enabling modular
                            integration and rapid maintenance.
                        </p>

                        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">

                            {/* Modular */}
                            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#c8e61e]/45 hover:bg-[#c8e61e]/[0.05]">
                                <Boxes className="mb-4 h-8 w-8 text-[#c8e61e]" />

                                <h3 className="font-semibold tracking-wide text-white">
                                    MODULAR
                                </h3>

                                <p className="mt-2 text-sm text-neutral-400">
                                    Architecture
                                </p>
                            </div>

                            {/* Lightweight */}
                            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#c8e61e]/45 hover:bg-[#c8e61e]/[0.05]">
                                <Feather className="mb-4 h-8 w-8 text-[#c8e61e]" />

                                <h3 className="font-semibold tracking-wide text-white">
                                    LIGHTWEIGHT
                                </h3>

                                <p className="mt-2 text-sm text-neutral-400">
                                    Frame
                                </p>
                            </div>

                            {/* Corrosion */}
                            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#c8e61e]/45 hover:bg-[#c8e61e]/[0.05]">
                                <ShieldCheck className="mb-4 h-8 w-8 text-[#c8e61e]" />

                                <h3 className="font-semibold tracking-wide text-white">
                                    CORROSION
                                </h3>

                                <p className="mt-2 text-sm text-neutral-400">
                                    Resistant
                                </p>
                            </div>

                            {/* Easy Manufacturing */}
                            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#c8e61e]/45 hover:bg-[#c8e61e]/[0.05]">
                                <Wrench className="mb-4 h-8 w-8 text-[#c8e61e]" />

                                <h3 className="font-semibold tracking-wide text-white">
                                    EASY
                                </h3>

                                <p className="mt-2 text-sm text-neutral-400">
                                    Manufacturing
                                </p>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* Thrusters Section */}
            <section
                id="thrusters-section"
                className="relative min-h-screen overflow-hidden bg-[#080908] text-white"
            >
                {/* Matte black base with subtle lime-green atmospheric glows */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse 44% 48% at 50% 56%, rgba(196, 228, 28, 0.16) 0%, rgba(110, 130, 12, 0.06) 44%, transparent 74%), radial-gradient(ellipse 38% 42% at 100% 0%, rgba(196, 228, 28, 0.18) 0%, transparent 65%), radial-gradient(ellipse 38% 42% at 0% 100%, rgba(186, 218, 24, 0.14) 0%, transparent 65%), linear-gradient(180deg, #070807 0%, #090b08 55%, #070807 100%)",
                    }}
                />

                {/* Oversized Faded Background Text */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-4 md:pt-8"
                >
                    <h2
                        className="select-none whitespace-nowrap font-['Antonio'] text-[13vw] font-black uppercase leading-none tracking-[0.02em] text-[#c8e61e]/22 lg:text-[11vw]"
                        style={{
                            transform: "scale(1.15, 1.35)",
                            transformOrigin: "top center",
                        }}
                    >
                        8 THRUSTERS
                    </h2>
                </div>

                <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1680px] grid-cols-1 items-center gap-12 px-6 py-24 lg:grid-cols-[27%_44%_29%] lg:gap-6 lg:px-12 lg:py-16">

                    {/* Left Content */}
                    <div className="flex flex-col justify-center sm:ml-6 lg:ml-12 lg:pt-16 xl:ml-16">
                        <div className="mb-4 flex items-center gap-4">
                            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#c8e61e]">
                                Total Control
                            </p>
                            <span className="h-px w-16 bg-[#c8e61e]/75" />
                        </div>

                        <h2 className="mb-8 font-['Inter'] text-4xl font-black leading-[1.08] tracking-tight text-white sm:text-5xl">
                            8 Thrusters.
                            <br />
                            <span className="text-[#c8e61e]">
                                Unlimited
                                <br />
                                Precision.
                            </span>
                        </h2>

                        <ul className="max-w-xs divide-y divide-white/[0.08]">
                            {[
                                { label: "4 Horizontal Thrusters", Icon: Fan },
                                { label: "4 Vertical Thrusters", Icon: Fan },
                                { label: "Full 6DOF Control", Icon: Box },
                                { label: "Stable Hovering", Icon: Crosshair },
                                { label: "Precise Navigation", Icon: Navigation },
                            ].map(({ label, Icon }) => (
                                <li
                                    key={label}
                                    className="flex items-center gap-4 py-3 text-[15px] font-medium text-white/90"
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#c8e61e]/45 bg-[#c8e61e]/[0.06] text-[#c8e61e]">
                                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                                    </span>
                                    <span>{label}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Center Vehicle Showcase with Glowing Orbital Rings */}
                    <div className="relative flex flex-col items-center justify-center lg:pt-14">
                        {/* Vehicle ambient glow */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-[6%] top-[10%] bottom-[16%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(200,232,28,0.18)_0%,rgba(128,154,14,0.06)_48%,transparent_74%)] blur-3xl"
                        />

                        <img
                            src="/vehicles/dhruva1.png"
                            alt="Thruster Layout"
                            className="relative z-10 w-full max-w-[760px] object-contain"
                            style={{
                                filter:
                                    "brightness(1.03) contrast(1.06) saturate(1.1) drop-shadow(0 20px 38px rgba(0,0,0,0.8))",
                            }}
                        />

                        {/* Concentric Orbital Ground Rings */}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 640 120"
                            className="pointer-events-none relative z-0 -mt-[13%] w-[94%] max-w-[680px]"
                            fill="none"
                        >
                            <defs>
                                <linearGradient id="thruster-ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#c8e61e" stopOpacity="0.05" />
                                    <stop offset="30%" stopColor="#c8e61e" stopOpacity="0.55" />
                                    <stop offset="50%" stopColor="#e3ff42" stopOpacity="0.95" />
                                    <stop offset="72%" stopColor="#c8e61e" stopOpacity="0.55" />
                                    <stop offset="100%" stopColor="#c8e61e" stopOpacity="0.05" />
                                </linearGradient>
                                <filter id="thruster-ring-glow" x="-10%" y="-40%" width="120%" height="180%">
                                    <feGaussianBlur stdDeviation="2.4" result="blur" />
                                    <feMerge>
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>
                            {/* Outer ring */}
                            <ellipse
                                cx="320"
                                cy="56"
                                rx="300"
                                ry="42"
                                stroke="url(#thruster-ring-grad)"
                                strokeWidth="1.25"
                                filter="url(#thruster-ring-glow)"
                            />
                            {/* Middle ring */}
                            <ellipse
                                cx="320"
                                cy="54"
                                rx="242"
                                ry="31"
                                stroke="url(#thruster-ring-grad)"
                                strokeWidth="1"
                                opacity="0.65"
                            />
                            {/* Inner subtle ring */}
                            <ellipse
                                cx="320"
                                cy="52"
                                rx="176"
                                ry="21"
                                stroke="#c8e61e"
                                strokeWidth="0.8"
                                strokeDasharray="10 14"
                                opacity="0.35"
                            />
                            {/* Accent nodes on front arc */}
                            <circle cx="176" cy="92" r="2.2" fill="#d9f24a" opacity="0.85" />
                            <circle cx="320" cy="98" r="2.5" fill="#e6ff55" opacity="0.95" />
                            <circle cx="468" cy="91" r="2.2" fill="#d9f24a" opacity="0.85" />
                        </svg>
                    </div>

                    {/* Right Side: Thruster Breakdown Cards */}
                    <div className="flex flex-col justify-center gap-6 lg:mr-6 lg:pt-20 xl:mr-10">

                        {/* Card 1: 4 Vertical Thrusters */}
                        <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#c8e61e]/35 bg-[#0a0d08]/70 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#c8e61e]/65 hover:bg-[#c8e61e]/[0.05]">
                            <div className="flex flex-col">
                                <div className="mb-3 text-[#c8e61e]">
                                    <svg width="28" height="36" viewBox="0 0 28 36" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="14" y1="3" x2="14" y2="33" />
                                        <polyline points="7 10 14 3 21 10" />
                                        <polyline points="7 26 14 33 21 26" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-white">
                                    4 Vertical Thrusters
                                </h3>
                                <p className="mt-1.5 text-sm text-neutral-400">
                                    Depth control and stable hovering.
                                </p>
                            </div>

                            {/* Wireframe Front View Diagram */}
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 120 120"
                                className="h-24 w-24 shrink-0 sm:h-28 sm:w-28"
                                fill="none"
                            >
                                {/* Thrust arrow Up */}
                                <path d="M60 28V8M54 14l6-6 6 6" stroke="#c8e61e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                {/* Thrust arrow Down */}
                                <path d="M60 90v20M54 104l6 6 6-6" stroke="#c8e61e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                {/* AUV front silhouette */}
                                <path
                                    d="M60 32c-8 0-12 8-18 20-7 13-16 20-16 26 0 7 6 10 15 10h38c9 0 15-3 15-10 0-6-9-13-16-26-6-12-10-20-18-20z"
                                    stroke="#c8e61e"
                                    strokeWidth="1.2"
                                    fill="rgba(200,230,30,0.06)"
                                    opacity="0.85"
                                />
                                {/* Inner rings */}
                                <circle cx="60" cy="56" r="12" stroke="#c8e61e" strokeWidth="1" opacity="0.7" />
                                <circle cx="60" cy="56" r="8" stroke="#c8e61e" strokeWidth="0.9" opacity="0.5" />
                                <circle cx="40" cy="75" r="7" stroke="#c8e61e" strokeWidth="1" opacity="0.7" />
                                <circle cx="80" cy="75" r="7" stroke="#c8e61e" strokeWidth="1" opacity="0.7" />
                                {/* Side vertical thruster pods */}
                                <rect x="16" y="42" width="12" height="16" rx="2" stroke="#c8e61e" strokeWidth="1" opacity="0.65" />
                                <rect x="92" y="42" width="12" height="16" rx="2" stroke="#c8e61e" strokeWidth="1" opacity="0.65" />
                                <line x1="28" y1="50" x2="39" y2="50" stroke="#c8e61e" strokeWidth="1" opacity="0.55" />
                                <line x1="81" y1="50" x2="92" y2="50" stroke="#c8e61e" strokeWidth="1" opacity="0.55" />
                            </svg>
                        </div>

                        {/* Card 2: 4 Horizontal Thrusters */}
                        <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#c8e61e]/35 bg-[#0a0d08]/70 p-6 backdrop-blur-sm transition-all duration-300 hover:border-[#c8e61e]/65 hover:bg-[#c8e61e]/[0.05]">
                            <div className="flex flex-col">
                                <div className="mb-3 text-[#c8e61e]">
                                    <svg width="38" height="26" viewBox="0 0 38 26" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="3" y1="13" x2="35" y2="13" />
                                        <polyline points="10 6 3 13 10 20" />
                                        <polyline points="28 6 35 13 28 20" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold text-white">
                                    4 Horizontal Thrusters
                                </h3>
                                <p className="mt-1.5 text-sm text-neutral-400">
                                    Precise movement and navigation.
                                </p>
                            </div>

                            {/* Wireframe Top View Diagram */}
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 120 120"
                                className="h-24 w-24 shrink-0 sm:h-28 sm:w-28"
                                fill="none"
                            >
                                {/* Thrust arrow Left */}
                                <path d="M28 60H8M14 54l-6 6 6 6" stroke="#c8e61e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                {/* Thrust arrow Right */}
                                <path d="M92 60h20M106 54l6 6-6 6" stroke="#c8e61e" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                {/* AUV top-down chassis */}
                                <rect x="38" y="24" width="44" height="72" rx="6" stroke="#c8e61e" strokeWidth="1.2" fill="rgba(200,230,30,0.06)" opacity="0.85" />
                                {/* Pressure hull core */}
                                <rect x="46" y="34" width="28" height="52" rx="3" stroke="#c8e61e" strokeWidth="1" opacity="0.6" />
                                <line x1="46" y1="50" x2="74" y2="50" stroke="#c8e61e" strokeWidth="0.9" opacity="0.45" />
                                <line x1="46" y1="70" x2="74" y2="70" stroke="#c8e61e" strokeWidth="0.9" opacity="0.45" />
                                {/* 4 corner thrusters */}
                                <rect x="30" y="26" width="8" height="18" rx="2" stroke="#c8e61e" strokeWidth="1" opacity="0.7" />
                                <rect x="82" y="26" width="8" height="18" rx="2" stroke="#c8e61e" strokeWidth="1" opacity="0.7" />
                                <rect x="30" y="76" width="8" height="18" rx="2" stroke="#c8e61e" strokeWidth="1" opacity="0.7" />
                                <rect x="82" y="76" width="8" height="18" rx="2" stroke="#c8e61e" strokeWidth="1" opacity="0.7" />
                            </svg>
                        </div>

                    </div>

                </div>
            </section>
            {/* Applications Section */}
            <section className="relative min-h-screen overflow-hidden bg-[#080908] text-white">

                {/* Matte black base with subtle corner lime-green atmospheric glows */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse 46% 52% at 100% 0%, rgba(196, 228, 28, 0.30) 0%, rgba(118, 140, 14, 0.13) 34%, transparent 72%), radial-gradient(ellipse 44% 50% at 0% 100%, rgba(186, 218, 24, 0.25) 0%, rgba(108, 128, 12, 0.11) 34%, transparent 70%), linear-gradient(180deg, #070807 0%, #090b08 55%, #070807 100%)",
                    }}
                />

                <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-10 py-20">

                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#c8e61e]">
                        BUILT FOR THE OCEAN
                    </p>

                    <h2 className="mb-10 text-center font-['Inter'] text-4xl font-black text-white md:mb-16 md:text-6xl">
                        Versatile. <span className="text-[#c8e61e]">Reliable.</span> Autonomous.
                    </h2>

                    <div className="grid w-full max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#c8e61e]/45 hover:bg-[#c8e61e]/[0.05]">
                            <div className="mb-6 flex justify-center">
                                <Waves size={64} strokeWidth={1.5} className="text-[#c8e61e]" />
                            </div>

                            <h3 className="mb-4 text-center text-xl font-bold text-white">
                                Inspection Mission
                            </h3>

                            <p className="text-center text-neutral-300/80">
                                Structural inspection of bridges,
                                dams, pipelines and offshore assets.
                            </p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#c8e61e]/45 hover:bg-[#c8e61e]/[0.05]">
                            <div className="mb-6 flex justify-center">
                                <Anchor size={64} strokeWidth={1.5} className="text-[#c8e61e]" />
                            </div>
                            <h3 className="mb-4 text-center text-xl font-bold text-white">
                                Research Applications
                            </h3>

                            <p className="text-center text-neutral-300/80">
                                Oceanography, habitat mapping
                                and environmental monitoring.
                            </p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#c8e61e]/45 hover:bg-[#c8e61e]/[0.05]">
                            <div className="mb-6 flex justify-center">
                                <FlaskConical size={64} strokeWidth={1.5} className="text-[#c8e61e]" />
                            </div>
                            <h3 className="mb-4 text-center text-xl font-bold text-white">
                                Academic Development
                            </h3>

                            <p className="text-center text-neutral-300/80">
                                A modular platform for innovation,
                                learning and experimentation.
                            </p>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-300 hover:border-[#c8e61e]/45 hover:bg-[#c8e61e]/[0.05]">
                            <div className="mb-6 flex justify-center">
                                <Radio size={64} strokeWidth={1.5} className="text-[#c8e61e]" />
                            </div>

                            <h3 className="mb-4 text-center text-xl font-bold text-white">
                                Autonomous Navigation
                            </h3>

                            <p className="text-center text-neutral-300/80">
                                Advanced sensors and control
                                algorithms for autonomous operation.
                            </p>
                        </div>

                    </div>

                </div>
            </section>
            {/* Form Follows Function */}
            <section className="min-h-screen overflow-hidden bg-[#f5f5f5] flex items-center">

                <div className="mx-auto grid h-full w-full max-w-[1900px] grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-8 xl:gap-10 px-6 md:px-16 py-12 xl:py-0">

                    {/* Left Content */}
                    <div className="flex flex-col justify-center md:col-span-3 xl:col-span-1">

                        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-gray-500">
                            DESIGN PHILOSOPHY
                        </p>

                        <h2 className="mb-8 font-['Inter'] text-5xl min-[1700px]:text-6xl font-black leading-none text-black">
                            FORM FOLLOWS
                            <br />
                            FUNCTION
                        </h2>

                        <p className="max-w-sm text-lg leading-relaxed text-gray-600">
                            The symmetric architecture minimizes drag while ensuring
                            balanced thrust distribution and ease of fabrication.
                        </p>

                        <div className="mt-10 h-[4px] w-16 bg-black" />
                    </div>

                    {/* Front View */}
                    <div className="rounded-lg bg-white p-6">
                        <img
                            src="/vehicles/front-view.webp"
                            alt="Front View"
                            className="h-[500px] w-full scale-150 object-contain"
                        />

                        <p className="mt-6 text-center text-sm font-bold uppercase tracking-[0.25em] text-black">
                            FRONT VIEW
                        </p>
                    </div>

                    {/* Isometric View */}
                    <div className="rounded-lg bg-white p-6">
                        <img
                            src="/vehicles/isometric-view.webp"
                            alt="Isometric View"
                            className="h-[500px] w-full scale-150 object-contain"
                        />

                        <p className="mt-6 text-center text-sm font-bold uppercase tracking-[0.25em] text-black">
                            ISOMETRIC VIEW
                        </p>
                    </div>

                    {/* Top View */}
                    <div className="rounded-lg bg-white p-6">
                        <img
                            src="/vehicles/top-view.webp"
                            alt="Top View"
                            className="h-[500px] w-full scale-150 object-contain"
                        />

                        <p className="mt-6 text-center text-sm font-bold uppercase tracking-[0.25em] text-black">
                            TOP VIEW
                        </p>
                    </div>

                </div>

            </section>
            {/* Technical Specifications */}
            <section className="relative min-h-screen overflow-hidden bg-black">

                {/* Background */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('/hero/dhruva-bg.webp')",
                    }}
                />

                <div className="absolute inset-0 bg-black/75" />

                <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-[50%_60%] items-center px-6 md:px-20 py-20 lg:py-0">

                    {/* Left Side */}
                    <div>

                        <h2 className="mb-8 md:mb-16 font-['Inter'] text-4xl sm:text-5xl md:text-7xl font-black leading-[0.95] text-white">
                            TECHNICAL
                            <br />
                            SPECIFICATION
                        </h2>

                        <div className="relative max-w-[600px] text-white">
                            {/* Vertical divider */}
                            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/20" />

                            {[
                                { left: { label: 'Length',        value: '480 mm'           }, right: { label: 'Thrusters', value: '8 (4H + 4V)' } },
                                { left: { label: 'Width',         value: '200 mm'           }, right: { label: 'Endurance', value: '4+ Hours'     } },
                                { left: { label: 'Height',        value: '210 mm'           }, right: { label: 'Payload',   value: '1.5 kg'       } },
                                { left: { label: 'Pressure Hull', value: '110 mm Acrylic Tube' }, right: { label: 'Max Depth', value: '300 m'     } },
                            ].map((row, i) => (
                                <div key={i} className="grid grid-cols-2 border-b border-white/10 mb-10 pb-6">
                                    {/* Left spec */}
                                    <div className="flex flex-col sm:flex-row sm:justify-between items-start pr-4 sm:pr-8">
                                        <span className="text-white/50 whitespace-nowrap">{row.left.label}</span>
                                        <span className="sm:text-right sm:ml-4">{row.left.value}</span>
                                    </div>
                                    {/* Right spec */}
                                    <div className="flex flex-col sm:flex-row sm:justify-between items-start pl-4 sm:pl-8">
                                        <span className="text-white/50 whitespace-nowrap">{row.right.label}</span>
                                        <span className="sm:text-right sm:ml-4">{row.right.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* Right Side — hidden on mobile */}
                    <div className="hidden lg:flex justify-end">

                        <img
                            src="/vehicles/dhruva2.webp"
                            alt="Dhruva"
                            className="w-[1200px] object-contain xl:-translate-x-55"
                        />

                    </div>

                </div>

                {/* Back to Top — bottom right pill */}
                <div className="absolute bottom-8 right-8 z-20">
                    <button
                        onClick={() => document.getElementById('dhruva-top')?.scrollIntoView({ behavior: 'smooth' })}
                        className="group flex items-center gap-3 bg-[#0d1f33] hover:bg-white border border-white/10 hover:border-white rounded-full px-6 py-3 transition-all duration-300 cursor-pointer"
                    >
                        <span className="text-white/40 group-hover:text-slate-500 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-300">Back to Top</span>
                        <svg className="w-4 h-4 text-cyan-400 group-hover:text-slate-700 transition-all duration-300 group-hover:-translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                        </svg>
                    </button>
                </div>

            </section>


        </div>
    );
}
