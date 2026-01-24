import img from "../assets/dp.png";
import { FaGithub, FaExternalLinkAlt, FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa"; 
import { SiTailwindcss, SiMongodb, SiExpress } from "react-icons/si";

const Home = () => {
  const skills = [
    { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
    { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-sky-400" /> },
  ];

  // Projects Data
  const projects = [
    {
      title: "E-Commerce App",
      description: "A full-stack MERN app with Stripe payment integration.",
      tags: ["React", "Node", "MongoDB"],
      link: "#",
      github: "#"
    },
    {
      title: "Social Media Dashboard",
      description: "Real-time analytics dashboard with dark mode support.",
      tags: ["React", "Tailwind", "Chart.js"],
      link: "#",
      github: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-20 px-4">
      
      {/* --- Hero Section --- */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 bg-white p-10 md:p-16 shadow-2xl max-w-5xl rounded-3xl border border-gray-100">
        <div className="text-center md:text-left order-2 md:order-1">
          <h1 className="text-5xl font-extrabold text-gray-900">Nabil <span className="text-blue-600">Ahmad</span></h1>
          <h2 className="text-xl font-medium text-gray-500 mt-2">MERN Stack Developer</h2>
          <div className="flex justify-center md:justify-start gap-4 mt-8">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg active:scale-95">Hire Me</button>
            <button className="border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-50 transition-all">Download CV</button>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white shadow-2xl">
            <img src={img} alt="Nabil Ahmad" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* --- Projects Section --- */}
      <div className="mt-24 max-w-5xl w-full">
        <h3 className="text-3xl font-bold text-gray-800 mb-10 text-center">Featured Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-all">
              <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400 italic">
                {/* Yahan aap project ki screenshot laga sakte hain */}
                [Project Image Placeholder]
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-gray-800">{project.title}</h4>
                <p className="text-gray-600 mt-2 text-sm">{project.description}</p>
                <div className="flex gap-2 mt-4">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-medium">{tag}</span>
                  ))}
                </div>
                <div className="flex gap-4 mt-6 border-t pt-4">
                  <a href={project.github} className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-blue-600"><FaGithub /> Github</a>
                  <a href={project.link} className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-blue-600"><FaExternalLinkAlt /> Live Demo</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- Skills Section --- */}
      <div className="mt-24 max-w-5xl w-full text-center">
        <h3 className="text-3xl font-bold text-gray-800 mb-10">Technical Skills</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center gap-3 hover:shadow-md transition-all">
              <div className="text-4xl">{skill.icon}</div>
              <span className="font-medium text-gray-700">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Home;