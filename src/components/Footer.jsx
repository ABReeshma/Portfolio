import {
  FaGithub,
  FaLinkedin,
  FaArrowUp,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

function Footer() {

  return (

    <footer className="bg-slate-900 text-white py-10">

      <div className="max-w-6xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Left */}

          <div className="text-center md:text-left">

            <h2 className="text-2xl font-bold">
              A B Reeshma
            </h2>

            <p className="text-slate-400 mt-2">
              Building software one project at a time.
            </p>

          </div>

          {/* Social Icons */}

          <div className="flex gap-5">

            <a
              href="https://github.com/ABReeshma"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white transition"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/reeshma-ab-094907321/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white transition"
            >
              <FaLinkedin size={24} />
            </a>

            <a
              href="https://leetcode.com/u/abreeshma/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 hover:text-white transition"
            >
              <SiLeetcode size={24} />
            </a>

          </div>

        </div>

        <div className="border-t border-slate-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} A B Reeshma. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-slate-400 hover:text-white transition"
          >
            Back to Top
            <FaArrowUp />
          </a>

        </div>

      </div>

    </footer>

  );
}

export default Footer;