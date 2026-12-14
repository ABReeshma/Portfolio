import {
  FaCode,
  FaServer,
  FaLaptopCode,
  FaDatabase,
  FaTools,
  FaBrain,
} from "react-icons/fa";

const skillCategories = [
  {
    title: "Languages",
    icon: <FaCode />,
    skills: ["Java", "Python", "JavaScript"],
  },
  {
    title: "Backend",
    icon: <FaServer />,
    skills: [
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "JWT",
      "Spring Data JPA",
      "Hibernate",
    ],
  },
  {
    title: "Frontend",
    icon: <FaLaptopCode />,
    skills: ["React", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Database",
    icon: <FaDatabase />,
    skills: ["MySQL", "Firebase"],
  },
  {
    title: "Tools",
    icon: <FaTools />,
    skills: [
      "Git",
      "GitHub",
      "Maven",
      "Postman",
      "VS Code",
      "IntelliJ IDEA",
      "Docker",
    ],
  },
  {
    title: "Core CS",
    icon: <FaBrain />,
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

function Skills() {
  return (
   <section
  id="skills"
  className="pt-16 pb-24 bg-white"
>
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}

        <div className="text-center mb-12">
  <p className="uppercase tracking-[4px] text-blue-600 font-semibold">
    Skills
  </p>

  <h2 className="text-5xl font-bold mt-2 text-gray-900">
    Technologies & Tools
  </h2>

  <p className="text-gray-500 mt-2 text-lg">
    Technologies I use to build reliable software.
  </p>
</div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-gray-50 rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="text-blue-600 text-xl">
                  {category.icon}
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-lg bg-white border border-gray-200 text-gray-700 text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
}

export default Skills;