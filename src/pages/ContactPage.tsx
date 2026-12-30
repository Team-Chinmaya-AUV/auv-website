// Add the team's email, phone or social links here as they become available.
const channels = [
  {
    label: "GitHub",
    value: "Team-Chinmaya-AUV",
    href: "https://github.com/Team-Chinmaya-AUV",
  },
];

export function ContactPage() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-32">
      <img
        src="/hero/home_bg.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 w-full max-w-xl text-center">
        <p className="mb-5 text-sm font-medium uppercase tracking-[0.35em] text-cyan-300 hero-fade-in">
          Contact
        </p>
        <h1
          className="font-[Orbitron] text-3xl font-black uppercase leading-tight sm:text-5xl hero-fade-in"
          style={{ animationDelay: "0.2s" }}
        >
          Get in touch
        </h1>
        <ul
          className="mt-10 space-y-4 hero-fade-in"
          style={{ animationDelay: "0.4s" }}
        >
          {channels.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                target="_blank"
                rel="noreferrer"
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/20 bg-black/40 px-6 py-5 transition-colors duration-300 hover:border-cyan-400"
              >
                <span className="text-sm text-slate-400">{channel.label}</span>
                <span className="font-medium text-white">{channel.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
