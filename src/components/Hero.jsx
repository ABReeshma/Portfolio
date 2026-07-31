import { HiArrowDownTray, HiArrowRight } from "react-icons/hi2";

function Hero() {
  return (
    <section
  id="home"
  className="min-h-screen flex items-center pt-24 md:pt-12 lg:pt-12"
>
      <div className="max-w-7xl mx-auto px-6 py-16 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}

          <div>

            <p className="uppercase tracking-[6px] text-blue-600 font-semibold">
              Hello, I'm
            </p>

            <h1 className="mt-4 text-6xl lg:text-7xl font-extrabold leading-tight text-gray-900">
              A B <span className="text-blue-600">Reeshma</span>
            </h1>

            <h2 className="mt-5 text-3xl font-semibold text-gray-700">
              Software Engineering Student
            </h2>

            <p className="mt-8 text-lg leading-8 text-gray-600 max-w-xl">
              I enjoy building software that solves real-world problems,
              continuously learning new technologies and growing as a software
              engineer through hands-on projects and problem solving.
            </p>

            <div className="flex gap-5 mt-10">

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-7 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-700 transition"
              >
                <HiArrowDownTray />
                Resume
              </a>

              <a
                href="#projects"
                className="border border-gray-300 px-7 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition"
              >
                View Projects
                <HiArrowRight />
              </a>

            </div>

          </div>

          {/* Right */}

          <div className="hidden lg:flex justify-center">

            <div className="w-[420px] h-[420px] rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white shadow-lg flex flex-col justify-center items-center p-10">

              <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold">
                R
              </div>

              <h3 className="text-3xl font-bold text-center mt-8">
                Turning Ideas
                <br />
                Into Software
              </h3>

              <p className="text-center text-gray-600 mt-6 leading-8">
                Every project is an opportunity to learn,
                improve and create something meaningful.
              </p>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;