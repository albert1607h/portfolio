import React from 'react';

const App = () => {
  // All your project data is now stored locally inside the component
  const projects = [
    {
        id: 1,
        title: "Student Mobility & Housing System",
        category: "Backend & Database",
        tech: "Java, MySQL",
        description: "Developed a comprehensive management architecture. Engineered precise database schemas mapping 'vehicle_name', 'status_v' (vehicle status), and 'status_p' (property status), alongside secure authentication using a dedicated 'password_ow' column."
    },
    {
        id: 2,
        title: "Biobin",
        category: "Bioscience & Sustainability",
        tech: "System Architecture",
        description: "Architected a conceptual solution for sustainable plastic waste degradation, designed specifically for a Bioscience Ideathon."
    },
    {
        id: 3,
        title: "LineageOS Custom ROM Build",
        category: "Low-Level Systems",
        tech: "AOSP, macOS, OnePlus 11R",
        description: "Successfully configured a macOS build environment to compile and synchronize kernel trees for custom Android firmware."
    },
    {
        id: 4,
        title: "Full-Stack Calculator",
        category: "Web Development",
        tech: "React, Express, Node.js",
        description: "Built a client-server application where a React frontend communicates with an Express backend to process arithmetic computations."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans selection:bg-blue-500 selection:text-white scroll-smooth">
      
      {/* Navigation / Header */}
      <header className="border-b border-gray-800 bg-gray-800 p-6 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tighter text-white">Albert Joy</h1>
          <nav className="flex gap-4 text-sm font-medium text-gray-400">
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto p-6 py-16">
        
        {/* Hero Section with Profile Photo and Links */}
        <section className="mb-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Software Developer <br/>
              <span className="text-blue-500">& Systems Architect.</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl leading-relaxed mx-auto md:mx-0">
              Specializing in full-stack web applications, database management, and low-level system integrations.
            </p>

            {/* Social & Professional Links */}
            <div className="flex flex-wrap gap-4 mt-8 justify-center md:justify-start">
              <a 
                href="https://www.linkedin.com/in/albert-joy-62a90a2ab/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/20 active:scale-95"
              >
                LinkedIn
              </a>
              <a 
                href="https://github.com/albert1607h" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gray-800 border border-gray-700 hover:border-gray-500 hover:bg-gray-700 text-white px-6 py-3 rounded-xl font-semibold transition-all active:scale-95"
              >
                GitHub
              </a>
              <a 
                href="https://www.xda-developers.com/profile/account/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-orange-500/10 border border-orange-500/50 hover:bg-orange-500/20 text-orange-400 px-6 py-3 rounded-xl font-semibold transition-all active:scale-95"
              >
                XDA Developers
              </a>
            </div>
          </div>
          
          {/* Profile Image */}
          <div className="flex-shrink-0">
            <img 
              src="https://media.licdn.com/dms/image/v2/D5603AQE5k4dtSuqGfA/profile-displayphoto-shrink_400_400/B56ZTRN9l.HEAg-/0/1738676886821?e=1773878400&v=beta&t=iQ8D65Y0NK_wGfju-IWAGQFdG5O2OF6IQSLV_Fnnc78" 
              alt="Albert Joy" 
              className="w-56 h-56 md:w-72 md:h-72 rounded-full border-4 border-gray-800 shadow-2xl object-cover ring-4 ring-blue-500 opacity-90 hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        </section>

        {/* Dynamic Projects Section */}
        <section id="projects" className="mb-24 scroll-mt-24">
          <h3 className="text-3xl font-bold text-white mb-8 border-b border-gray-800 pb-4">Featured Work</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <div key={project.id} className="bg-gray-800 border border-gray-700 p-8 rounded-xl hover:border-blue-500 transition-all duration-300">
                <div className="text-xs font-mono text-blue-400 mb-3 uppercase tracking-wider">{project.category}</div>
                <h4 className="text-2xl font-bold text-white mb-3">{project.title}</h4>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">{project.description}</p>
                <div className="text-xs font-medium text-gray-400 bg-gray-900 inline-block px-3 py-1 rounded-full border border-gray-700">
                  {project.tech}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills Section */}
        <section id="skills" className="scroll-mt-24">
          <h3 className="text-3xl font-bold text-white mb-8 border-b border-gray-800 pb-4">Technical Arsenal</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Core Languages */}
            <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl hover:border-gray-500 transition-colors">
              <h4 className="text-blue-400 font-mono text-sm mb-5 uppercase tracking-widest font-bold">Languages</h4>
              <div className="flex flex-wrap gap-3">
                {['Java', 'Python', 'JavaScript (ES6+)', 'SQL', 'C'].map(skill => (
                  <span key={skill} className="bg-gray-900 text-gray-300 px-3 py-1.5 rounded-lg text-sm border border-gray-700 shadow-sm">{skill}</span>
                ))}
              </div>
            </div>

            {/* Frameworks & Tools */}
            <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl hover:border-gray-500 transition-colors">
              <h4 className="text-purple-400 font-mono text-sm mb-5 uppercase tracking-widest font-bold">Web & Frameworks</h4>
              <div className="flex flex-wrap gap-3">
                {['React.js', 'Node.js', 'Express', 'HTML5/CSS3'].map(skill => (
                  <span key={skill} className="bg-gray-900 text-gray-300 px-3 py-1.5 rounded-lg text-sm border border-gray-700 shadow-sm">{skill}</span>
                ))}
              </div>
            </div>

            {/* Architecture & Logic */}
            <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl hover:border-gray-500 transition-colors">
              <h4 className="text-green-400 font-mono text-sm mb-5 uppercase tracking-widest font-bold">Systems & Concepts</h4>
              <div className="flex flex-wrap gap-3">
                {['MySQL (ER Models)', 'AOSP / LineageOS', 'Machine Learning', 'Digital Logic Design', 'Formal Automata'].map(skill => (
                  <span key={skill} className="bg-gray-900 text-gray-300 px-3 py-1.5 rounded-lg text-sm border border-gray-700 shadow-sm">{skill}</span>
                ))}
              </div>
            </div>

          </div>
        </section>

      </main>
    </div>
  );
};

export default App;