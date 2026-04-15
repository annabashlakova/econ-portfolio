import Image from "next/image";
import { Nav } from "@/components/Nav";
import { ProjectsGallery } from "@/components/ProjectsGallery";

const skills = ["Python", "pandas", "scikit-learn", "SQL", "Plotly", "Git"];

export default function Home() {
  return (
    <main id="top">
      <Nav />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-16 sm:pt-20">
        <div className="grid items-center gap-10 sm:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-pink-600 dark:text-pink-400">
              Economics · Finance · Data
            </p>
            <h1 className="text-5xl font-bold leading-tight tracking-tight text-stone-600 sm:text-6xl dark:text-neutral-50">
              Anna Bashlakova
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
              Sophomore at Northeastern University studying Economics and Finance, with
              hands-on experience in Python, econometric modeling, and data analysis.
              Passionate about applying quantitative methods to real-world financial
              problems, with a background shaped by international education and diverse
              academic experiences.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="rounded-full border border-rose-300 px-5 py-2.5 text-sm font-semibold text-rose-500 transition hover:bg-rose-50 dark:border-rose-400/40 dark:text-rose-300 dark:hover:bg-rose-500/10"
              >
                View projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-neutral-800 transition hover:border-neutral-500 hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900"
              >
                Get in touch
              </a>
            </div>
          </div>
          <div className="relative mx-auto hidden h-56 w-56 overflow-hidden rounded-full ring-2 ring-pink-200 ring-offset-4 ring-offset-white sm:block sm:h-64 sm:w-64 dark:ring-pink-400/30 dark:ring-offset-neutral-950">
            <Image
              src="/photo.jpg"
              alt="Anna Bashlakova"
              fill
              priority
              sizes="256px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="border-t border-pink-200/60 dark:border-pink-500/10"
      >
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-sm font-mono uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">
            About
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
            I&apos;m studying BS Economics and Business Administration (Finance) at
            Northeastern University. I enjoy turning messy data into clear decisions —
            whether that&apos;s building regression models, exploring market data, or
            prototyping dashboards.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="border-t border-pink-200/60 dark:border-pink-500/10"
      >
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-sm font-mono uppercase tracking-[0.25em] text-rose-500 dark:text-rose-300">
            Projects
          </h2>
          <ProjectsGallery />
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="border-t border-pink-200/60 dark:border-pink-500/10"
      >
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-sm font-mono uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">
            Skills
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {skills.map((s) => (
              <li
                key={s}
                className="rounded-full border border-pink-200 bg-pink-50/60 px-4 py-1.5 font-mono text-sm text-pink-800 dark:border-pink-400/30 dark:bg-pink-500/10 dark:text-pink-200"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="border-t border-pink-200/60 dark:border-pink-500/10"
      >
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-sm font-mono uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">
            Contact
          </h2>
          <p className="mt-4 text-lg text-neutral-700 dark:text-neutral-300">
            Open to internships, research, and collaborations.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <a
              href="mailto:as.bashlakova@gmail.com"
              className="rounded-full border border-rose-300 px-5 py-2.5 font-semibold text-rose-500 transition hover:bg-rose-50 dark:border-rose-400/40 dark:text-rose-300 dark:hover:bg-rose-500/10"
            >
              as.bashlakova@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/anna-bashlakova-1292ba39a"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-indigo-300 px-5 py-2.5 font-semibold text-indigo-700 transition hover:bg-indigo-50 dark:border-indigo-400/40 dark:text-indigo-300 dark:hover:bg-indigo-500/10"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/annabashlakova"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-neutral-300 px-5 py-2.5 font-semibold text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-900"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-pink-200/60 dark:border-pink-500/10">
        <div className="mx-auto max-w-6xl px-6 py-6 font-mono text-xs text-neutral-500">
          © {new Date().getFullYear()} Anna Bashlakova · built with Next.js
        </div>
      </footer>
    </main>
  );
}
