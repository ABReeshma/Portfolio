import {
  FaGraduationCap,
  FaBullseye,
  FaBookOpen,
} from "react-icons/fa";

function About() {
  return (
    <section
  id="about"
  className="pt-19 pb-16  bg-[#F5F8FF] border-y border-slate-200"
>
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mt-2 text-gray-900">
            About Me
          </h2>

        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left */}

          <div>

            <p className="text-lg leading-9 text-gray-600">

              I'm a Software Engineering student who enjoys
              transforming ideas into practical software solutions.
              I believe the best way to learn is by building projects,
              solving problems and continuously improving every day.

              <br /><br />

              Outside academics, I spend my time exploring modern
              technologies, strengthening my problem-solving mindset
              and working on projects that challenge me to become a
              better developer.

            </p>

          </div>

          {/* Right */}

          <div className="grid grid-cols-1 gap-5">

            <div className="bg-white rounded-2xl p-5 shadow-sm">

              <div className="flex items-center gap-3 mb-3">
                <FaGraduationCap className="text-blue-600" />
                <h3 className="font-bold text-lg">
                  Education
                </h3>
              </div>

              <p className="text-gray-600">
                Integrated M.Tech CSE
              </p>

              <p className="text-gray-500">
                VIT-AP University
              </p>

              <p className="font-semibold mt-2">
                CGPA : 8.60
              </p>

            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm">

              <div className="flex items-center gap-3 mb-3">
                <FaBullseye className="text-blue-600" />
                <h3 className="font-bold text-lg">
                  Career Vision
                </h3>
              </div>

              <p className="text-gray-600">
                To build software that creates real-world impact while
                continuously growing as a Software Engineer.
              </p>

            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm">

              <div className="flex items-center gap-3 mb-3">
                <FaBookOpen className="text-blue-600" />
                <h3 className="font-bold text-lg">
                  Currently Learning
                </h3>
              </div>

              <p className="text-gray-600">
                Cloud Computing & Advanced Backend Development
              </p>

            </div>

          </div>

        </div>

      </div>
      
    </section>
  );
}

export default About;