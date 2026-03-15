import React from "react";

const AboutPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}

      <div className="bg-blue-900 text-white py-20 text-center">

        <h1 className="text-4xl font-bold mb-4">
          Vignan University Alumni Portal
        </h1>

        <p className="max-w-3xl mx-auto text-lg text-blue-100">
          Connecting students, alumni, faculty, and administrators through a
          modern digital platform designed to strengthen professional networks
          and support career growth.
        </p>

      </div>


      {/* UNIVERSITY INFO */}

      <div className="max-w-6xl mx-auto p-10">

        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          About Vignan University
        </h2>

        <p className="text-gray-600 leading-relaxed mb-4">
          Vignan's Foundation for Science, Technology and Research (VFSTR),
          popularly known as Vignan University, is a prestigious institution
          dedicated to providing high quality education in engineering,
          technology, management, and science disciplines. The university
          focuses on innovation, research, and industry oriented learning to
          prepare students for global careers.
        </p>

        <p className="text-gray-600 leading-relaxed">
          With advanced laboratories, modern infrastructure, experienced
          faculty, and strong industry partnerships, the university has
          produced thousands of successful graduates working in leading
          multinational companies across the world.
        </p>

      </div>


      {/* IT DEPARTMENT */}

      <div className="bg-white py-16">

        <div className="max-w-6xl mx-auto px-10">

          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Information Technology Department
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            The Department of Information Technology at Vignan University
            provides students with strong foundations in software development,
            data science, artificial intelligence, networking, and
            cybersecurity. The department emphasizes practical learning
            through projects, internships, research activities, and industry
            collaboration.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Students from the IT department regularly participate in national
            level hackathons, technical competitions, and innovation programs.
            Many graduates are currently working in global organizations such
            as Microsoft, Amazon, Infosys, TCS, Accenture, Google, and other
            top companies.
          </p>

        </div>

      </div>


      {/* VISION & MISSION */}

      <div className="max-w-6xl mx-auto py-16 px-10">

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-white p-8 rounded-xl shadow-md">

            <h3 className="text-2xl font-bold mb-4 text-blue-700">
              Our Vision
            </h3>

            <p className="text-gray-600">
              To create a strong global network of alumni who contribute to the
              academic growth of the university and support current students in
              building successful careers.
            </p>

          </div>

          <div className="bg-white p-8 rounded-xl shadow-md">

            <h3 className="text-2xl font-bold mb-4 text-blue-700">
              Our Mission
            </h3>

            <p className="text-gray-600">
              To build an interactive alumni platform that encourages
              collaboration, knowledge sharing, mentorship, and career
              opportunities for students and alumni.
            </p>

          </div>

        </div>

      </div>


      {/* PORTAL FEATURES */}

      <div className="bg-gray-100 py-16">

        <div className="max-w-6xl mx-auto px-10">

          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Alumni Portal Key Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

            <div className="bg-white p-6 rounded-xl shadow">

              <h4 className="font-bold text-lg mb-2">
                Alumni Directory
              </h4>

              <p className="text-gray-600 text-sm">
                Search alumni by batch, company, or location to build
                professional connections.
              </p>

            </div>


            <div className="bg-white p-6 rounded-xl shadow">

              <h4 className="font-bold text-lg mb-2">
                Networking
              </h4>

              <p className="text-gray-600 text-sm">
                Communicate with alumni and students to build mentorship
                relationships.
              </p>

            </div>


            <div className="bg-white p-6 rounded-xl shadow">

              <h4 className="font-bold text-lg mb-2">
                Job Opportunities
              </h4>

              <p className="text-gray-600 text-sm">
                Alumni can post internships and job openings for students.
              </p>

            </div>


            <div className="bg-white p-6 rounded-xl shadow">

              <h4 className="font-bold text-lg mb-2">
                Alumni Events
              </h4>

              <p className="text-gray-600 text-sm">
                Manage alumni meets, webinars, and university events easily.
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* STATISTICS */}

      <div className="max-w-6xl mx-auto py-16 px-10">

        <div className="grid md:grid-cols-4 gap-8 text-center">

          <div>

            <h3 className="text-4xl font-bold text-blue-700">
              10,000+
            </h3>

            <p className="text-gray-600">
              Alumni Network
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-bold text-blue-700">
              500+
            </h3>

            <p className="text-gray-600">
              Industry Partners
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-bold text-blue-700">
              200+
            </h3>

            <p className="text-gray-600">
              Faculty Members
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-bold text-blue-700">
              20+
            </h3>

            <p className="text-gray-600">
              Years of Excellence
            </p>

          </div>

        </div>

      </div>


      {/* FOOTER */}

      <div className="bg-blue-900 text-white text-center py-6">

        <p>
          © {new Date().getFullYear()} Vignan University | Information Technology Department
        </p>

      </div>

    </div>
  );
};

export default AboutPage;