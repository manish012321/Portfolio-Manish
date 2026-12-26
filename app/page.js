'use client'
import React from 'react'
import Left from './components/Left'
import Ridgeline from './components/Ridgeline'
import { motion } from "motion/react"
import { BrainCircuit, Braces, Database, SearchCheck } from "lucide-react"
import EeveeGame from '../components/EeveeGame'


const stackRow = { show: { transition: { staggerChildren: 0.05 } } }
const stackItem = {
  hidden: { opacity: 0, y: 14, scale: 0.8 },
  show: { opacity: 1, y: 0, scale: 1 },
}

const page = () => {

  // Skills as listed on the resume. Concepts with no official logo use a `Symbol` instead.
  const techStack = {
    Languages: [
      { name: "JavaScript", icon: "/javascript-svgrepo-com.svg" },
      { name: "TypeScript", icon: "/typescript-icon-svgrepo-com.svg" },
      { name: "C++", icon: "/tech/cplusplus.svg" },
      { name: "HTML5", icon: "/html-124-svgrepo-com.svg" },
      { name: "CSS3", icon: "/tech/css.svg" },
    ],
    Frontend: [
      { name: "React", icon: "/reactjs-svgrepo-com.svg" },
      { name: "Next.js", icon: "/next-js-svgrepo-com.svg" },
      { name: "Redux Toolkit", icon: "/redux-svgrepo-com.svg" },
      { name: "Tailwind", icon: "/tailwind-css-svgrepo-com.svg" },
      { name: "Zustand", icon: "/tech/zustand.webp" },
      { name: "shadcn/ui", icon: "/tech/shadcn.svg" },
    ],
    Backend: [
      { name: "Node.js", icon: "/tech/nodejs.svg" },
      { name: "Express", icon: "/express-svgrepo-com.svg" },
      { name: "REST APIs", Symbol: Braces },
      { name: "WebSockets", icon: "/tech/websocket.svg" },
      { name: "OAuth 2.0", icon: "/tech/oauth.svg" },
      { name: "JWT", icon: "/tech/jwt.svg" },
    ],
    "Databases & ORM": [
      { name: "MongoDB", icon: "/mongo-svgrepo-com.svg" },
      { name: "PostgreSQL", icon: "/postgresql-svgrepo-com.svg" },
      { name: "Supabase", icon: "/tech/supabase.svg" },
      { name: "Redis", icon: "/tech/redis.svg" },
      { name: "Prisma", icon: "/tech/prisma.svg" },
      { name: "Mongoose", icon: "/tech/mongoose.svg" },
      { name: "SQL", Symbol: Database },
    ],
    "DevOps & Tools": [
      { name: "Git", icon: "/git-svgrepo-com.svg" },
      { name: "GitHub Actions", icon: "/github-svgrepo-com.svg" },
      { name: "Docker", icon: "/docker-svgrepo-com.svg" },
      { name: "Postman", icon: "/postman-svgrepo-com.svg" },
      { name: "Vercel", icon: "/vercel-svgrepo-com.svg" },
      { name: "Render", icon: "/tech/render.svg" },
      { name: "Hostinger", icon: "/tech/hostinger.svg" },
    ],
    "Additional Tools": [
      { name: "Gemini API", icon: "/tech/gemini.svg" },
      { name: "Groq API", icon: "/tech/groq.svg" },
      { name: "AI-assisted Dev", Symbol: BrainCircuit },
      { name: "SEO", Symbol: SearchCheck },
    ],
  }

  const focuses = [
    {
      emoji: "💼",
      title: "Web Developer & Digital Marketer at RDIT Services",
      desc: "Building responsive websites, managing hosting on Hostinger, and improving technical SEO.",
    },
    {
      emoji: "🚀",
      title: "Building Full-Stack Apps",
      desc: "Crafting scalable web apps with Next.js, Node.js, and MongoDB.",
    },
    {
      emoji: "📚",
      title: "Learning DSA & System Design",
      desc: "Strengthening problem-solving skills and understanding large-scale system architecture.",
    },
    {
      emoji: "🌐",
      title: "Open Source Contributions",
      desc: "Exploring and contributing to open source projects to grow and give back to the community.",
    },
  ]

  return (
    <section className='dark:bg-zinc-900 min-h-screen w-full md:flex'>

      <Left />

      {/* Right Content */}
      <div className='md:w-3/5 p-4 md:p-8'>

        {/* Card */}
        <div className='page-card rounded-none md:rounded-xl border-y md:border border-zinc-200 dark:border-zinc-700 bg-gray-200 dark:bg-night'>

          {/* File Header */}
          <div className='flex items-center gap-2 px-4 py-3 border-b border-zinc-400 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 md:rounded-t-xl'>
            <div className='flex gap-1.5'>
              <span className='w-3 h-3 rounded-full bg-red-400' />
              <span className='w-3 h-3 rounded-full bg-yellow-400' />
              <span className='w-3 h-3 rounded-full bg-green-400' />
            </div>
            <p className='text-xs font-mono text-gray-500 dark:text-gray-400 ml-2'>
              manishsuriyal/<span className='text-gray-800 dark:text-gray-200'>Overview</span>
              <span className='text-gray-400'>.md</span>
            </p>
          </div>

          <Ridgeline />

          {/* Content */}
          <div className='p-6 md:p-8 space-y-8'>

            {/* Hero Section */}
            <div className='space-y-3 pb-6 border-b border-zinc-400 dark:border-zinc-700'>
              <p className='text-xs font-mono text-blue-500 dark:text-blue-400 tracking-widest uppercase'>
                — Welcome to My Digital Space —
              </p>
              <h1
                className='text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100'>
                Hi, I'm Manish Suriyal 👋
              </h1>
              <p className='text-gray-500 dark:text-gray-400 text-sm'>
                Full Stack Developer | Software Engineer
              </p>
            </div>

            {/* About Section */}
            <div className='space-y-3 pb-6 border-b border-zinc-400 dark:border-zinc-700'>
              <h2 className='text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2'>
                <span>🧑‍💻</span> About Me
              </h2>
              <p className='text-sm text-gray-600 dark:text-gray-400 leading-relaxed'>
                I'm a passionate <span className='text-blue-500 font-medium'>Full-Stack Developer</span> with a
                BSc in Information Technology, based in <span className='font-medium text-gray-800 dark:text-gray-200'>Dehradun, Uttarakhand</span>.
                This portfolio is a reflection of my journey in crafting impactful, scalable,
                and user-centric web applications using modern technologies.
              </p>
              <p className='text-sm text-gray-500 dark:text-gray-400 border-l-2 border-blue-400 pl-3'>
                I believe in learning by building — every project here represents my dedication
                to solving real-world problems through clean code and thoughtful design.
              </p>
            </div>

            {/* Tech Stack */}
            <div className='space-y-4 pb-6 border-b border-zinc-400 dark:border-zinc-700'>
              <h2 className='text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2'>
                <span>🛠️</span> Tech Stack
              </h2>

              {Object.entries(techStack).map(([category, items]) => (
                <div key={category} className='space-y-3'>
                  <p className='text-xs font-mono uppercase tracking-widest text-gray-700 dark:text-gray-400'>
                    {category}
                  </p>
                  <motion.div
                    className='flex flex-wrap gap-3'
                    variants={stackRow}
                    initial='hidden'
                    whileInView='show'
                    viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                  >
                    {items.map((tech) => (
                      <motion.div
                        key={tech.name}
                        variants={stackItem}
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        title={tech.name}
                        className='flex flex-col items-center gap-1 cursor-pointer group'
                      >
                        <div className='w-12 h-12 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-white group-hover:border-blue-400 dark:group-hover:border-blue-500 group-hover:shadow-md transition-all p-2'>
                          {tech.icon ? (
                            <img src={tech.icon} alt={tech.name} className='w-full h-full object-contain' />
                          ) : (
                            <tech.Symbol aria-hidden='true' strokeWidth={1.75} className='w-full h-full p-0.5 text-blue-700' />
                          )}
                        </div>
                        <span className='text-xs text-gray-500 dark:text-gray-400 group-hover:text-blue-500 transition-colors'>
                          {tech.name}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              ))}

              <p className='text-sm text-gray-500 dark:text-gray-400 border-l-2 border-blue-400 pl-3'>
                Continuously exploring new tools, frameworks, and best practices to improve
                scalability, maintainability, and developer experience.
              </p>
            </div>

            {/* Current Focus */}
            <div className='space-y-4'>
              <h2 className='text-lg font-bold '>
                🎯 Current Focus
              </h2>
              <div className='space-y-3'>
                {focuses.map((item) => (
                  <div
                    key={item.title}
                    className='reveal flex items-start gap-3 p-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 hover:border-blue-400 dark:hover:border-blue-500 transition-all'
                  >
                    <span className='text-xl'>{item.emoji}</span>
                    <div>
                      <p className='text-sm font-medium text-gray-900 dark:text-white'>
                        {item.title}
                      </p>
                      <p className='text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed'>
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* About Me */}
            <div className='space-y-3'>
              <h2 className='text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2'>
                🧭 About Me
              </h2>

              <ul className='space-y-2'>
                {[
                  "🎓 BSc in Information Technology, DAV PG College, Dehradun (2023 - 2026)",
                  "💻 Passionate about building full-stack web applications",
                  "🌱 Always learning and exploring new technologies",
                  "🤝 Open to collaborations and open-source contributions",
                  "🎨 Constantly learning and applying modern web technologies through practical projects"
                ].map((item) => (
                  <li
                    key={item}
                    className='flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400'
                  >
                    <span className='mt-0.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0 mt-2' />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* lets connect */}
            <div className='space-y-3'>
              <h2 className='text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2'>
                🧭 Lets connect
              </h2>
              <div className='flex gap-2'>
                <motion.div
                  className='flex flex-col gap-1 cursor-pointer group'
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <a className='w-12 h-12 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-white group-hover:border-blue-400 dark:group-hover:border-blue-500 group-hover:shadow-md transition-all p-2'
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=manishsuriyal21@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer">
                    <img
                      src='/gmail-svgrepo-com.svg'
                      alt='gmail-icon'
                      className='w-full h-full object-contain '
                    />
                  </a>
                </motion.div>

                <motion.div
                  className='flex flex-col gap-1 cursor-pointer group'
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <a className='w-12 h-12 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-white group-hover:border-blue-400 dark:group-hover:border-blue-500 group-hover:shadow-md transition-all p-2'
                    href="https://x.com/manish161615"
                    target="_blank"
                    rel="noopener noreferrer">
                    <img
                      src='/twitter.png'
                      alt='x-icon'
                      className='w-full h-full object-contain '
                    />
                  </a>
                </motion.div>

                <motion.div
                  className='flex flex-col gap-1 cursor-pointer group'
                  whileHover={{ scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  <a className='w-12 h-12 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-white group-hover:border-blue-400 dark:group-hover:border-blue-500 group-hover:shadow-md transition-all p-2'
                    href="https://www.linkedin.com/in/manish-suriyal-dev/"
                    target="_blank"
                    rel="noopener noreferrer">
                    <img
                      src='/linkedin.png'
                      alt='linkedin-icon'
                      className='w-full h-full object-contain '
                    />
                  </a>
                </motion.div>
              </div>


            </div>

            {/* Box Game */}
            <div className='space-y-3'>
              <h1 className='text-2xl font-bold '>Game</h1>
              <EeveeGame />
            </div>

          </div>
        </div>
      </div>

    </section>
  )
}

export default page