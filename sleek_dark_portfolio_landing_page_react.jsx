export default function PortfolioLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative font-sans">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10rem] left-[-10rem] w-[30rem] h-[30rem] bg-fuchsia-500/20 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-[-12rem] right-[-8rem] w-[28rem] h-[28rem] bg-cyan-500/20 blur-3xl rounded-full animate-pulse" />
        <div className="absolute top-[40%] left-[45%] w-[20rem] h-[20rem] bg-violet-500/10 blur-3xl rounded-full animate-pulse" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-wide">
            VIXUS
          </h1>

          <nav className="hidden md:flex gap-10 text-sm text-white/70">
            <a href="#about" className="hover:text-white transition">About</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#skills" className="hover:text-white transition">Skills</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </nav>

          <button className="px-5 py-2 rounded-full bg-white text-black text-sm font-medium hover:scale-105 transition">
            Resume
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-32 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-white/70">Available for Freelance</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-semibold leading-tight tracking-tight">
            Building
            <span className="block bg-gradient-to-r from-fuchsia-400 via-violet-300 to-cyan-300 text-transparent bg-clip-text">
              sleek digital
            </span>
            experiences.
          </h1>

          <p className="mt-8 text-lg text-white/60 max-w-xl leading-relaxed">
            Motion designer and creative developer crafting futuristic interfaces,
            elegant animations, and minimalist experiences inspired by Apple-level polish.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="px-7 py-4 rounded-2xl bg-white text-black font-medium hover:scale-105 transition duration-300 shadow-2xl">
              View Projects
            </button>

            <button className="px-7 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-lg hover:bg-white/10 transition">
              Contact Me
            </button>
          </div>
        </div>

        {/* Floating UI Card */}
        <div className="relative flex justify-center">
          <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/20 to-cyan-500/20 blur-3xl rounded-full" />

          <div className="relative w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-[0_0_60px_rgba(255,255,255,0.08)]">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl font-medium">Creative Dashboard</h2>
                <p className="text-white/50 text-sm mt-1">Realtime workflow</p>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-cyan-400" />
            </div>

            <div className="space-y-5">
              <div className="rounded-2xl bg-black/40 border border-white/10 p-5">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-white/60">UI Design</span>
                  <span>92%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[92%] bg-gradient-to-r from-fuchsia-500 to-violet-400 rounded-full" />
                </div>
              </div>

              <div className="rounded-2xl bg-black/40 border border-white/10 p-5">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-white/60">Motion Graphics</span>
                  <span>88%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[88%] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" />
                </div>
              </div>

              <div className="rounded-2xl bg-black/40 border border-white/10 p-5">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-white/60">Frontend</span>
                  <span>84%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[84%] bg-gradient-to-r from-violet-500 to-pink-500 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 max-w-7xl mx-auto px-6 py-28">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-white/40 mb-6">
              About Me
            </p>

            <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
              Designing interfaces
              <span className="block text-white/40">
                that feel alive.
              </span>
            </h2>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-white/60 leading-relaxed text-lg">
            I create modern digital experiences blending motion, clean typography,
            futuristic UI systems, and elegant interactions. My work focuses on
            clarity, emotion, and immersive visual storytelling.
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-white/40 mb-4">
              Selected Work
            </p>
            <h2 className="text-4xl font-semibold">Featured Projects</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:-translate-y-2 transition duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition" />

              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-cyan-400 mb-8" />

                <h3 className="text-2xl font-medium mb-4">
                  Project {item}
                </h3>

                <p className="text-white/60 leading-relaxed mb-8">
                  Futuristic landing experience with smooth motion design,
                  interactive layouts, and premium glassmorphism aesthetics.
                </p>

                <button className="text-sm text-white/80 hover:text-white transition">
                  Explore Project →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative z-10 max-w-7xl mx-auto px-6 py-28">
        <div className="rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-10 md:p-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-white/40 mb-4">
                Expertise
              </p>

              <h2 className="text-4xl md:text-5xl font-semibold leading-tight max-w-2xl">
                Creative tools for building future-ready experiences.
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 text-white/70">
              {[
                'Figma',
                'React',
                'Tailwind',
                'Motion Design',
                'Cavalry',
                'After Effects',
                'UI/UX',
                'Brand Design',
              ].map((skill) => (
                <div
                  key={skill}
                  className="px-5 py-4 rounded-2xl border border-white/10 bg-black/30"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 max-w-5xl mx-auto px-6 py-32 text-center">
        <div className="rounded-[3rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-12 md:p-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-500/10 to-cyan-500/10 blur-3xl" />

          <div className="relative z-10">
            <p className="text-sm uppercase tracking-[0.25em] text-white/40 mb-6">
              Let’s Build Something
            </p>

            <h2 className="text-4xl md:text-6xl font-semibold leading-tight mb-8">
              Turning ideas into
              <span className="block bg-gradient-to-r from-fuchsia-400 to-cyan-300 text-transparent bg-clip-text">
                immersive experiences.
              </span>
            </h2>

            <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
              Open for collaborations, freelance work, and creative projects.
            </p>

            <button className="px-8 py-4 rounded-2xl bg-white text-black font-medium hover:scale-105 transition duration-300">
              Start a Project
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-6 text-center text-white/40 text-sm">
        © 2026 VIXUS. Crafted with futuristic pixels.
      </footer>
    </div>
  )
}
