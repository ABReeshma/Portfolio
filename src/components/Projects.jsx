import React from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaStar,
} from "react-icons/fa";

const featuredProject = {
  title: "AI Resume Analyzer",
  description:
    "An AI-powered Resume Analyzer that evaluates resumes using ATS scoring, extracts skills, provides detailed feedback, and helps candidates improve their chances of getting shortlisted. Built with a modern full-stack architecture and designed to solve real-world recruitment problems.",
  image: "/projects/resume-analyzer.png",
  tech: [
    "React",
    "Tailwind CSS",
    "Spring Boot",
    "Java",
    "MySQL",
    "REST API",
    "Gemini AI",
  ],
  github: "https://github.com/ABReeshma/AI-Resume-Analyzer",
  demo: "#",
};

const projects = [
  {
    title: "SkillSwap",
    description:
      "A mentorship platform where students can learn new skills from mentors. Includes authentication, role-based access, mentorship requests, and a clean dashboard experience.",
    image: "/projects/skillswap.png",
    tech: [
      "React",
      "Spring Boot",
      "Java",
      "MySQL",
      "JWT",
      "REST API",
    ],
    github: "https://github.com/ABReeshma/skillswap",
  },
  {
    title: "UpLift",
    description:
      "A motivational productivity web app that encourages users with daily quotes, goal tracking, streaks, and a positive user experience powered by Firebase.",
    image: "/projects/uplift.png",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Firebase",
      "Firestore",
    ],
    github: "https://github.com/ABReeshma/UpLift-app",
  },
];

const TechBadge = ({ tech }) => (
  <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 transition hover:bg-blue-100">
    {tech}
  </span>
);

const Projects = () => {
  return (
    <section
      id="projects"
      className="pt-19 pb-16  bg-[#F5F8FF] border-y border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.35em] text-blue-600">
            PROJECTS
          </p>

          <h2 className="mt-4 text-4xl font-extrabold text-slate-900 md:text-5xl">
            Things I've Built
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            A few projects that helped me strengthen my backend,
            frontend and problem-solving skills.
          </p>
        </div>

        {/* Featured Project */}
        <div className="mt-20 overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 p-10">
              <img
  src={featuredProject.image}
  alt={featuredProject.title}
  className="max-h-80 object-contain"
/>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center p-10 lg:p-12">
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                <FaStar className="text-yellow-500" />
                Featured Project
              </div>

              <h3 className="text-3xl font-bold text-slate-900">
                {featuredProject.title}
              </h3>

              <p className="mt-5 leading-8 text-slate-600">
                {featuredProject.description}
              </p>

              {/* Tech */}
              <div className="mt-8 flex flex-wrap gap-3">
                {featuredProject.tech.map((item) => (
                  <TechBadge
                    key={item}
                    tech={item}
                  />
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={featuredProject.github}
                   target="_blank"
                   rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition duration-300 hover:bg-slate-800"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={featuredProject.demo}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-blue-600 px-6 py-3 font-semibold text-blue-600 transition duration-300 hover:bg-blue-600 hover:text-white"
                >
                  <FaExternalLinkAlt />
                  Coming Soon
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Other Projects */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
            >
              {/* Image */}
              <div className="flex h-56 items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 p-6">
                <img
  src={project.image}
  alt={project.title}
  className="h-full w-full rounded-2xl object-contain p-4"
/>
              </div>

              {/* Content */}
              <div className="p-7">
                <h3 className="text-2xl font-bold text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {project.description}
                </p>

                {/* Tech */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <TechBadge
                      key={item}
                      tech={item}
                    />
                  ))}
                </div>

                {/* Button */}
                <div className="mt-8">
                  <a
                    href={project.github}
                     target="_blank"
                     rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition duration-300 hover:bg-blue-600"
                  >
                    <FaGithub />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;