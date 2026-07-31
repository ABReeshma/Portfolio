import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaFileDownload,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

function Contact() {
  const contacts = [
  {
    icon: <FaEnvelope size={24} />,
    title: "Email",
    value: "abreeshma6002@gmail.com",
    link: "mailto:abreeshma6002@gmail.com",
  },
  {
    icon: <FaGithub size={24} />,
    title: "GitHub",
    value: "github.com/ABReeshma",
    link: "https://github.com/ABReeshma",
  },
  {
    icon: <FaLinkedin size={24} />,
    title: "LinkedIn",
    value: "linkedin.com/in/reeshma-ab-094907321",
    link: "https://www.linkedin.com/in/reeshma-ab-094907321/",
  },
  {
    icon: <SiLeetcode size={24} />,
    title: "LeetCode",
    value: "leetcode.com/u/abreeshma",
    link: "https://leetcode.com/u/abreeshma/",
  },
  {
    icon: <FaFileDownload size={24} />,
    title: "Resume",
    value: "Download Resume",
    link: "/resume.pdf",
  },
];

  return (
    <section
      id="contact"
      className="bg-white py-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-blue-600 font-semibold">
            Contact
          </p>

          <h2 className="text-5xl font-bold mt-2 text-gray-900">
            Let's Connect
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto leading-8">
            I'm always open to internship opportunities,
            collaborations and interesting software engineering
            discussions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {contacts.map((item) => (

            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-5 bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-500 hover:shadow-lg transition duration-300"
            >

              <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">

                {item.icon}

              </div>

              <div>

                <h3 className="font-semibold text-lg text-gray-900">
                  {item.title}
                </h3>

                <p className="text-gray-500">
                  {item.value}
                </p>

              </div>

            </a>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Contact;