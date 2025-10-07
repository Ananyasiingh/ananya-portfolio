import { Sparkles, Star, Award, Briefcase, Code2, Mail, Github, Linkedin, Moon, Sun,FileText, Camera, Plane, BookOpen, Rocket } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import profileImage from './assets/Gemini_Generated_Image_v05nfav05nfav05n.png';
// ... existing imports

function App() {
  const [darkMode, setDarkMode] = useState(false);
  
  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved) {
      setDarkMode(JSON.parse(saved));
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', JSON.stringify(newMode));
  };
  const projects = [
    {
      title: "Telecom Churn Predictor",
      description: "A Streamlit web app that predicts customer churn with 81% accuracy using ensemble learning models, with dashboards highlighting key churn drivers.",
      tags: ["Python", "scikit-learn", "Streamlit", "Pandas", "NumPy", "Matplotlib", "Render"],
      color: "from-blue-100 to-cyan-100",
      image: "/src/assets/TelecomChurnPrediction.png",
      github: 'https://telecom-churn-analysis-gl3a.onrender.com/'
    },
    {
      title: "CODEWARS – Coding Contest Platform",
      description: "A full-stack platform for coding contests with a responsive React frontend, RESTful Node.js APIs, and scalable MongoDB backend. Deployed globally with 99% uptime.",
      tags: ["React", "Redux Toolkit", "Tailwind CSS", "Node.js", "Express", "MongoDB", "TypeScript", "Vercel", "Render"],
      color: "from-purple-100 to-pink-100",
      image: "/src/assets/CodeWars.png",
      github: 'https://github.com/Ananyasiingh/CODEWARS'
    },
    {
      title: "MediMate – Healthcare Website",
      description: "An AI-powered healthcare platform with disease prediction, AI health assistant, medicine availability checker, and online doctor consultation.",
      tags: ["Machine Learning", "Python", "Web Development"],
      color: "from-green-100 to-emerald-100",
      image: "/src/assets/Medimate.png",
      github: 'https://github.com/Ananyasiingh/MediMate'
    },
    {
      title: "Audible Dataset Dashboard Development",
      description: "Crafted an unprecedented dashboard masterpiece from the real Audible dataset, meticulously cleaning data and performing in-depth exploratory analysis. Received accolades for transformative impact on strategic decision-making and operational efficiency.",
      tags: ["Pandas", "Matplotlib", "Seaborn", "Power BI"],
      color: "from-yellow-100 to-orange-100",
      image: "",
      github: 'https://github.com/Ananyasiingh'
    }
  ];


  const experiences = [
  {
    role: "Intern",
    company: "Edunet Foundation",
    period: "May–Jun 2024",
    description: [
      "Performed exploratory data analysis on telecom churn datasets using Pandas & Seaborn",
      "Developed predictive churn models with ensemble learning (Gradient Boosting, Logistic Regression, AdaBoost)",
      "Created visual insights and dashboards to guide customer retention strategies",
      "Collaborated with cross-functional teams to interpret model outputs for business decision-making"
    ],
  },
  {
    role: "Apprenticeship",
    company: "Reskill",
    period: "Jun–Aug 2023",
    description: [
      "Explored cutting-edge AI & ML technologies including Vision Models, Vertex AI and Generative AI",
      "Applied collaborative filtering techniques to design user-centric AI recommendations",
      "Worked with the COCO dataset to strengthen AI/ML foundations",
      "Contributed to Conversational AI solutions for real-world applications"
    ],
  },
];


  const achievements = [
  {
    title: "Top 5% Participant",
    organization: "Adobe GenSolve Hackathon",
    description: "Advanced to Round 2 among 100,000+ participants"
  },
  {
    title: "Runner Up",
    organization: "Data-Vizard Competition, Synergy’24 (DSE)",
    description: "Showcased exceptional data visualization and dashboard skills"
  },
  {
    title: "Pragati Mentee",
    organization: "Infosys Pragati: Path to Future",
    description: "Chosen for a prestigious professional growth and development program"
  }
];


  const hobbies = [
    {
      title: '',
      description: '',
      icon: Camera,
      color: 'from-blue-400 to-cyan-400',
      image: '/src/assets/Image1.jpeg' // Add your image path here, e.g., '/src/assets/photography.jpg'
    },
    {
      title: '',
      description: '',
      icon: Plane,
      color: 'from-pink-400 to-rose-400',
      image: '/src/assets/Image2.jpeg' // Add your image path here
    },
    {
      title: '',
      description: '',
      icon: BookOpen,
      color: 'from-purple-400 to-indigo-400',
      image: '/src/assets/Image3.jpeg' // Add your image path here
    }
  ];


  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode
        ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900'
        : 'bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50'
    }`}>
      {/* Dark Mode Toggle */}
      <motion.button
        onClick={toggleDarkMode}
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        whileHover={{ scale: 1.1, rotate: 180 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className={`fixed top-6 right-6 z-50 p-4 rounded-full shadow-lg ${
          darkMode
            ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
            : 'bg-white text-purple-600 hover:bg-purple-50'
        }`}
        aria-label="Toggle dark mode"
      >
        {darkMode ? <Sun size={24} /> : <Moon size={24} />}
      </motion.button>

      {/* Decorative Elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className={`fixed top-10 left-10 ${
          darkMode ? 'text-purple-500' : 'text-purple-200'
        }`}
      >
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          <Star size={24} fill="currentColor" />
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 0.5, x: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className={`fixed top-1/4 right-20 ${
          darkMode ? 'text-pink-500' : 'text-pink-200'
        }`}
      >
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles size={32} />
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className={`fixed bottom-1/3 left-1/4 ${
          darkMode ? 'text-blue-400' : 'text-blue-200'
        }`}
      >
        <motion.div
          animate={{ rotate: -360, scale: [1, 1.3, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        >
          <Star size={20} fill="currentColor" />
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 0.5, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        className={`fixed bottom-20 right-1/3 ${
          darkMode ? 'text-purple-400' : 'text-purple-200'
        }`}
      >
        <motion.div
          animate={{ x: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles size={28} />
        </motion.div>
      </motion.div>

      {/* Hero Section */}

      <header className="relative px-6 py-20 md:py-32">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-32 h-32 mx-auto rounded-full overflow-hidden shadow-xl ring-4 ring-purple-400 ring-opacity-50"
              >
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover object-top"
                  style={{ objectPosition: 'center 20%' }}
                />
              </motion.div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-2 -right-2"
              >
                <Sparkles className="text-yellow-400" size={28} />
              </motion.div>
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`text-5xl md:text-7xl font-light mb-4 tracking-tight ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}
          >
            Ananya Singh
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className={`text-xl md:text-2xl mb-8 font-light ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            Building data-driven solutions with the speed of a sprinter :)
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex justify-center gap-4 mb-12"
          >
            <motion.a
              href="ananyatechwiz@gmail.com"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`p-3 rounded-full shadow-lg ${
                darkMode ? 'bg-gray-800 text-purple-400' : 'bg-white text-purple-500'
              }`}
            >
              <Mail size={20} />
            </motion.a>
            <motion.a
              href="https://github.com/Ananyasiingh"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`p-3 rounded-full shadow-lg ${
                darkMode ? 'bg-gray-800 text-purple-400' : 'bg-white text-purple-500'
              }`}
            >
              <Github size={20} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/ananya-singh-7b6238248/"
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`p-3 rounded-full shadow-lg ${
                darkMode ? 'bg-gray-800 text-purple-400' : 'bg-white text-purple-500'
              }`}
            >
              <Linkedin size={20} />
            </motion.a>
            <motion.a
              href="https://codolio.com/profile/ananyasingh"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5, rotate: 15 }}
              whileTap={{ scale: 0.95 }}
              className={`p-3 rounded-full shadow-lg ${
                darkMode ? 'bg-gradient-to-br from-pink-600 to-orange-500 text-white' : 'bg-gradient-to-br from-pink-400 to-orange-400 text-white'
              }`}
            >
              <Rocket size={20} />
            </motion.a>
          </motion.div>
        </div>
      </header>


      

      {/* About Me Section */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8 justify-center"
          >
            <Star className={darkMode ? 'text-purple-500' : 'text-purple-400'} size={24} fill="currentColor" />
            <h2 className={`text-4xl md:text-5xl font-light ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>About Me</h2>
            <Star className={darkMode ? 'text-pink-500' : 'text-pink-400'} size={24} fill="currentColor" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ y: -10 }}
            className={`rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden ${
              darkMode ? 'bg-gray-800 bg-opacity-50' : 'bg-white'
            }`}
          >
            <div className={`absolute top-0 right-0 w-64 h-64 rounded-full -mr-32 -mt-32 opacity-50 ${
              darkMode ? 'bg-gradient-to-br from-purple-900 to-pink-900' : 'bg-gradient-to-br from-purple-100 to-pink-100'
            }`}></div>
            <div className="relative z-10">
              <p className={`text-lg md:text-xl leading-relaxed mb-6 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                I'm a final year Computer Science and Engineering student with a minor in Data Science. I’m passionate about solving real-world problems through data, AI, and scalable software solutions. With hands-on experience in machine learning, full-stack development, and data visualization, I love building impactful projects that bridge technology and business insights. 
              </p>
              <p className={`text-lg md:text-xl leading-relaxed ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Outside of academics, I enjoy exploring creative outlets like dashboard design, hackathons, and mentoring opportunities that help me grow while contributing to the tech community.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section className={`px-6 py-16 md:py-24 ${
        darkMode ? 'bg-black bg-opacity-20' : 'bg-white bg-opacity-50'
      }`}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-12 justify-center"
          >
            <Briefcase className={darkMode ? 'text-blue-500' : 'text-blue-400'} size={24} />
            <h2 className={`text-4xl md:text-5xl font-light ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>My Experience</h2>
          </motion.div>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ x: 10, scale: 1.02 }}
                className={`rounded-2xl shadow-lg p-8 relative overflow-hidden ${
                  darkMode ? 'bg-gray-800 bg-opacity-50' : 'bg-white'
                }`}
              >
                <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-purple-400 to-pink-400"></div>
                <div className="ml-4">
                  <h3 className={`text-2xl font-normal mb-2 ${
                    darkMode ? 'text-white' : 'text-gray-800'
                  }`}>{exp.role}</h3>
                  <p className={`font-medium mb-1 ${
                    darkMode ? 'text-purple-400' : 'text-purple-600'
                  }`}>{exp.company}</p>
                  <p className={`text-sm mb-3 ${
                    darkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>{exp.period}</p>
                  <ul className={`list-disc list-inside space-y-1 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    {exp.description.map((point: string, i: number) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-12 justify-center"
          >
            <Award className={darkMode ? 'text-yellow-400' : 'text-yellow-500'} size={24} />
            <h2 className={`text-4xl md:text-5xl font-light ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>My Achievements</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className={`rounded-2xl shadow-lg p-6 text-center ${
                  darkMode ? 'bg-gray-800 bg-opacity-50' : 'bg-white'
                }`}
              >
                <div className={`inline-block p-4 rounded-full mb-4 ${
                  darkMode ? 'bg-gradient-to-br from-yellow-900 to-orange-900' : 'bg-gradient-to-br from-yellow-100 to-orange-100'
                }`}>
                  <Award className={darkMode ? 'text-yellow-400' : 'text-yellow-600'} size={32} />
                </div>
                <h3 className={`text-xl font-normal mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-800'
                }`}>{achievement.title}</h3>
                <p className={`font-medium text-sm mb-3 ${
                  darkMode ? 'text-purple-400' : 'text-purple-600'
                }`}>{achievement.organization}</p>
                <p className={`text-sm leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Projects Section */}
      <section className={`px-6 py-16 md:py-24 ${
        darkMode ? 'bg-black bg-opacity-20' : 'bg-white bg-opacity-50'
      }`}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-12 justify-center"
          >
            <Code2 className={darkMode ? 'text-cyan-400' : 'text-cyan-500'} size={24} />
            <h2 className={`text-4xl md:text-5xl font-light ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>My Projects</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => project.github && window.open(project.github, '_blank')}
                className={`rounded-3xl shadow-xl overflow-hidden ${
                  darkMode ? 'bg-gray-800 bg-opacity-50' : 'bg-white'
                } ${project.github ? 'cursor-pointer' : ''}`}
              >
                <div className={`h-48 relative overflow-hidden ${!project.image ? `bg-gradient-to-br ${project.color}` : ''} flex items-center justify-center`}>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <div className="absolute top-4 right-4">
                        <Sparkles className="text-white opacity-70" size={28} />
                      </div>
                      <Code2 className="text-white opacity-80" size={64} />
                    </>
                  )}
                  {project.github && (
                    <div className="absolute bottom-4 right-4 bg-black bg-opacity-50 backdrop-blur-sm rounded-full p-2">
                      <Github className="text-white" size={20} />
                    </div>
                  )}
                </div>
                <div className="p-8">
                  <h3 className={`text-2xl font-normal mb-3 ${
                    darkMode ? 'text-white' : 'text-gray-800'
                  }`}>{project.title}</h3>
                  <p className={`leading-relaxed mb-6 ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-4 py-2 rounded-full text-sm font-medium ${
                          darkMode ? 'bg-purple-900 text-purple-300' : 'bg-purple-100 text-purple-700'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section className="px-6 py-16 md:py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-12 justify-center"
          >
            <Camera className={darkMode ? 'text-pink-400' : 'text-pink-500'} size={24} />
            <h2 className={`text-4xl md:text-5xl font-light ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>Beyond the screen, I thrive on the track and court</h2>
          </motion.div>

          {/* Hanging String */}
          <div className="relative pt-8 pb-24">
            <svg className="absolute top-0 left-0 w-full h-16" preserveAspectRatio="none">
              <path
                d="M0,30 Q150,20 300,35 T600,30 T900,35 T1200,30 T1500,35"
                stroke={darkMode ? '#6b7280' : '#9ca3af'}
                strokeWidth="2"
                fill="none"
              />
            </svg>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
              {hobbies.map((hobby, index) => {
                const HobbyIcon = hobby.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: -50, rotate: -5 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.2,
                      type: 'spring',
                      stiffness: 100
                    }}
                    className="relative"
                  >
                    {/* Clip/Pin */}
                    <motion.div
                      animate={{ rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className={`absolute -top-6 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full z-10 shadow-lg ${
                        darkMode ? 'bg-green-600' : 'bg-green-500'
                      }`}
                    >
                      <div className={`absolute inset-2 rounded-full ${
                        darkMode ? 'bg-green-700' : 'bg-green-600'
                      }`}></div>
                    </motion.div>

                    {/* Photo Card */}
                    <motion.div
                      whileHover={{ y: -10, rotate: index % 2 === 0 ? 3 : -3, scale: 1.05 }}
                      className={`rounded-2xl shadow-2xl overflow-hidden ${
                        darkMode ? 'bg-gray-800' : 'bg-white'
                      } p-6`}
                      style={{
                        transform: `rotate(${index % 2 === 0 ? '2deg' : '-2deg'})`
                      }}
                    >
                      <div className={`h-70 rounded-xl overflow-hidden ${!hobby.image ? `bg-gradient-to-br ${hobby.color}` : ''} flex items-center justify-center mb-4`}>
                        {hobby.image ? (
                          <img
                            src={hobby.image}
                            alt={hobby.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <HobbyIcon className="text-white" size={64} strokeWidth={1.5} />
                        )}
                      </div>
                      <h3 className={`text-xl font-normal mb-2 text-center ${
                        darkMode ? 'text-white' : 'text-gray-800'
                      }`}>{hobby.title}</h3>
                      <p className={`text-center text-sm ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>{hobby.description}</p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

          

      {/* 🚀 DOWNLOAD RESUME SECTION - NEW SECTION (Styled to match Contact) */}
        <section 
            id="resume" 
            className={`px-6 py-16 md:py-24`} // Inherits background from the parent div
        >
            <div className="max-w-xl mx-auto text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="flex items-center gap-3 mb-4 justify-center"
                >
                    <FileText className={darkMode ? 'text-pink-500' : 'text-pink-400'} size={24} /> {/* ICON COLOR MATCHED */}
                    <h2 className={`text-4xl md:text-5xl font-light ${
                        darkMode ? 'text-white' : 'text-gray-800'
                    }`}>Ready for a Deeper Dive?</h2>
                </motion.div>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className={`text-xl mb-8 font-light ${
                        darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}
                >
                    Download my latest curriculum vitae (CV) for a full overview of my technical experience, achievements, and professional background.
                </motion.p>
                
                <motion.a 
                    href="/path/to/your/resume.pdf" // ⚠️ CHANGE THIS LINK TO YOUR RESUME FILE
                    download
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    // BUTTON GRADIENT MATCHED: purple-500 to pink-500
                    whileHover={{ scale: 1.05, boxShadow: '0 20px 50px rgba(168, 85, 247, 0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center justify-center px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-xl font-bold text-lg w-full sm:w-auto transition duration-300"
                >
                    <FileText size={20} className="mr-2" />
                    Download Full Resume (PDF)
                </motion.a>
            </div>
        </section>


      {/* Contact Section */}
      <section id="contact" className="px-6 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8 justify-center"
          >
            <Mail className={darkMode ? 'text-pink-500' : 'text-pink-400'} size={24} />
            <h2 className={`text-4xl md:text-5xl font-light ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}>Get In Touch</h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`text-xl mb-8 font-light ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            I love meeting people who are as excited about tech, data, or even sprint relays as I am! Whether you want to brainstorm a project, talk about AI, or challenge me to a 100m dash. Let's connect!
          </motion.p>
          <motion.form
            action="https://formspree.io/f/xldpbqer"
            method="POST"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center gap-4 max-w-sm mx-auto mt-8 w-full"
            >
            <input type="text" name="name" placeholder="Your Name" required
                className="p-3 w-full border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-purple-500"
                style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
            />
            <input type="email" name="_replyto" placeholder="Your Email Address" required
                className="p-3 w-full border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-purple-500"
                style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
            />
            <textarea name="message" placeholder="Your Message" required
                className="p-3 w-full border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-purple-500 resize-none h-32"
                style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
            ></textarea>

            <button type="submit"
                className="inline-block px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg font-medium text-lg w-full transition duration-300 hover:scale-[1.02]"
            >
                Send Message
            </button>
          </motion.form>
        </div>
      </section>
      

      {/* Footer */}
      <footer className={`px-6 py-12 ${
        darkMode ? 'bg-black bg-opacity-20' : 'bg-white bg-opacity-50'
      }`}>
        <div className="max-w-6xl mx-auto text-center">
          <p className={`font-light ${
            darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Crafted with precision & passion by Ananya Singh
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
