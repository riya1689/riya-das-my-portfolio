import React, { useState, useEffect, useCallback } from 'react';
import { TypeAnimation } from 'react-type-animation';

import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; // <-- loadSlim is a lighter engine

// --- Asset Imports ---
import profileImage from './assets/Riya-Das.png';
import profileImageBorder from './assets/squareBorder.png'
import pupilGrapgh from './assets/pupilGraph.png';
import pupilProfile from './assets/pupilRate.png';
import codechefRating from './assets/codechefRating3.png';
import styleNest from './assets/styleNest.png';
import betterUapp from './assets/betterUapp1.png';
import flowerStore from './assets/flowerStore1.png';
import vTube from './assets/vTube1.png';
import CircularProgress from './components/CircularProgress.jsx'; 
import ToolIcon from './components/ToolIcon.jsx'; 

// skill icon
import gitIcon from './assets/icons8-github-logo-30.png';
import vercelIcon from './assets/icons8-vero-64.png';
import renderIcon from './assets/renderIcon.png';
import adobeillustratorIcon from './assets/icons8-adobe-illustrator-48.png';
import figmaIcon from './assets/icons8-figma-48.png';
import postmanIcon from './assets/postmanIcon.png';
import codeforcesIcon from './assets/icons8-codeforces-24.png';
import codechecfIcon from './assets/icons8-codechef-50.png';
import leetCodeIcon from './assets/icons8-leetcode-24.png';




// --- Particle Configuration (No changes here) ---
const particlesOptions = {
    background: {
        color: {
            value: '#ffffff'
        },
    },
    fpsLimit: 120,
    interactivity: {
        events: {
            onHover: {
                enable: true,
                mode: 'repulse',
            },
            onClick: {
                enable: true,
                mode: 'push',
            },
            resize: true,
        },
        modes: {
            repulse: {
                distance: 100,
                duration: 0.4,
            },
            push: {
                quantity: 4,
            },
        },
    },
    particles: {
        color: {
            value: '#0ea5e9',
        },
        links: {
            color: '#0ea5e9',
            distance: 150,
            enable: true,
            opacity: 0.5,
            width: 1,
        },
        move: {
            direction: 'none',
            enable: true,
            outModes: {
                default: 'bounce',
            },
            random: false,
            speed: 2,
            straight: false,
        },
        number: {
            density: {
                enable: true,
                area: 800,
            },
            value: 80,
        },
        opacity: {
            value: 0.5,
        },
        shape: {
            type: 'circle',
        },
        size: {
            value: { min: 1, max: 5 },
        },
    },
    detectRetina: true,
};

// ... All my other components (SKILLS, PROJECTS, Header, Hero, etc.)

const SKILLS_DATA = [
    {
        category: "Programming Languages",
        skills: [
            { name: "C", type: "progress", percentage: 98 },
            { name: "C++", type: "progress", percentage: 99 },
            { name: "JavaScript", type: "progress", percentage: 98 },
            { name: "Python", type: "progress", percentage: 75 },
        ],
    },
    {
        category: " ",
        skills: [
            { name: "Data Structure ", type: "progress", percentage: 85  },
            { name: "Algorithm", type: "progress", percentage: 85 },
        ],
    },
    {
        category: "Web Development",
        skills: [
            { name: "HTML", type: "progress", percentage: 98 }, // Placeholder value
            { name: "CSS", type: "progress", percentage: 95 }, // Placeholder value
            { name: "React", type: "progress", percentage: 85 },
            { name: "Tailwind CSS", type: "progress", percentage: 90 },
            { name: "Daisy UI", type: "progress", percentage: 95 },
        ],
    },
     {
        category: "Database",
        skills: [
            { name: "MongoDB", type: "progress", percentage: 75 }, // Placeholder value
        ],
    },
    {
        category: "Tools & Platforms",
        skills: [
            { name: "Git", type: "icon", imageUrl: gitIcon }, 
            { name: "Vercel", type: "icon", imageUrl: vercelIcon },
            { name: "Render", type: "icon", imageUrl: renderIcon },
            { name: "Adobe Illustrator", type: "icon", imageUrl: adobeillustratorIcon },
            { name: "Figma", type: "icon", imageUrl: figmaIcon },
            { name: "Postman", type: "icon", imageUrl: postmanIcon },
        ],
    },
    {
        category: "Competitive Programming",
        skills: [
            { name: "Codeforces", type: "icon", imageUrl: codeforcesIcon },
            { name: "CodeChef", type: "icon", imageUrl: codechecfIcon },
            { name: "LeetCode", type: "icon", imageUrl: leetCodeIcon },
        ],
    },
];


const PROJECTS = [
    {
        title: "StyleNest - E-commerce Platform",
        description: "StyleNest is a complete e-commerce website designed with product categories, search functionality, and modern UI components.It provides a smooth browsing experience with structured navigation and product filtering.The project focuses on delivering a scalable and user-friendly shopping interface.",
        tags: ["React", "JavaScript(ES6+)", "Tailwind CSS", "HTML5"],
        liveUrl: "https://style-nest-ecommerce-website.vercel.app/",
        githubUrl: "https://github.com/riya1689/StyleNest-ecommerce-website",
        imageUrl: styleNest
    },

     {
        title: "BetterU mobile app",
        description: "A React native expo app. AI & Experts for a lighter mind and a brighter life.BetterU is an AI-powered mental health counseling application designed to bridge the gap between individuals and professional mental health support.",
        tags: ["React", "Node.js", "MongoDB", "Express"],
        liveUrl: "https://better-u-mobile-app.vercel.app/",
        githubUrl: "https://github.com/riya1689/BetterU-app",
        imageUrl: betterUapp
    },
    {
        title: "VTube - Video streaming website",
        description: "VTube is a video-sharing website frontend built with category filters, video cards, and search options.It dynamically fetches and displays content through APIs for a seamless user experience.The project highlights clean UI, responsive design, and efficient data handling.",
        tags: ["React", "JavaScript(ES6+)", "Tailwind CSS", "Daisy UI"],
        liveUrl: "https://v-tube-website.vercel.app/",
        githubUrl: "https://github.com/riya1689/VTube-website",
        imageUrl: vTube
    },

    {
        title: "Flower Store - E-commerce Platform",
        description: "FlowerStore is a flower-selling website featuring product categories, filtering, and search functionality.It integrates API fetch to display products dynamically with a simple and elegant interface.The project emphasizes user-friendly design tailored for online flower shopping.",
        tags: ["React", "JavaScript(ES6+)", "Tailwind CSS", "Daisy UI","Postman"],
        liveUrl: "https://flower-store-website.vercel.app/",
        githubUrl: "https://github.com/riya1689/flower-store-website",
        imageUrl: flowerStore
    },
];
const ACHIEVEMENTS = [
  {
    title: "Codeforces Pupil",
    description: "Achieved Codeforces Pupil with a max rating of 1226. Built strong problem-solving skills through consistent practice and challenging contests. Continuously improving competitive programming strategies with real-world applications.",
    imageUrl: pupilProfile
  },
  {
    title: "Ranked Graph Codeforces ",
    description: "My contest graph shows that every contest was not easy for me. I faced negative ratings, learned from mistakes, and kept pushing forward. This journey reflects resilience, growth, and continuous effort in problem solving.",
    imageUrl: pupilGrapgh
  },
  {
    title: "CodeChef Rating",
    description: "Reached a max rating of 1365 on CodeChef.Country rank 1825. Global rank 50041.ocused on steady growth in competitive programming.",
    imageUrl: codechefRating
  },
];
const SkillBadge = ({ skill }) => (
    <span className="bg-slate-200 text-sky-700 text-sm font-medium me-2 px-3 py-1.5 rounded-full">
        {skill}
    </span>
);
const ProjectCard = ({ project }) => (
    <div className="bg-slate-100 rounded-lg overflow-hidden shadow-lg hover:shadow-sky-500/20 transition-shadow duration-300 ease-in-out border border-slate-200">
        <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
        <div className="p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-2">{project.title}</h3>
            <p className="text-slate-700 mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                    <span key={tag} className="bg-sky-100 text-sky-800 text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
                ))}
            </div>
            <div className="flex justify-end gap-4 mt-4">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-sky-600 transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-sky-600 transition-colors duration-300">
                     <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                </a>
            </div>
        </div>
    </div>
);
const AchievementCard = ({ achievement }) => (
    <div className="bg-white border border-slate-200 max-w-lg mx-auto rounded-lg overflow-hidden shadow-lg cursor-pointer select-none
                       transition-all duration-300 ease-in-out transform
                       hover:scale-105 hover:-rotate-3 hover:shadow-2xl hover:shadow-sky-400/25">
        <img src={achievement.imageUrl} alt={achievement.title} className="w-full h-56 object-cover" draggable="false" />
        <div className="p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-2">{achievement.title}</h3>
            <p className="text-slate-700">{achievement.description}</p>
        </div>
    </div>
);
const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());
    const navLinks = ["Home", "Skills", "Projects", "Achievement", "Experience", "About", "Contact"];
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);
    const formattedDate = currentTime.toLocaleDateString(undefined, {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    });
    const formattedTime = currentTime.toLocaleTimeString();
    return (
        <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-slate-200">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#home" className="text-2xl font-bold text-slate-900"><span className="text-sky-500">Riya</span> Das</a>
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map(link => (<a key={link} href={`#${link.toLowerCase()}`} className="text-slate-600 hover:text-sky-500 transition-colors duration-300">{link}</a>))}
                    <div className="border-l border-slate-300 pl-6 text-right">
                        <p className="text-sm text-slate-600 font-medium">{formattedTime}</p>
                        <p className="text-xs text-slate-700">{formattedDate}</p>
                    </div>
                </div>
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900 focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path></svg>
                    </button>
                </div>
            </nav>
            {isOpen && (
                <div className="md:hidden px-6 pt-2 pb-4">
                    {navLinks.map(link => (<a key={link} href={`#${link.toLowerCase()}`} onClick={() => setIsOpen(false)} className="block py-2 text-slate-600 hover:text-sky-500">{link}</a>))}
                </div>
            )}
        </header>
    );
};
const Hero = () => (
    <section id="home" className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between min-h-screen ">
        
        {/* CHANGED: Adjusted width to md:w-1/2 to balance with the larger image */}
        <div className="md:w-1/2 text-center md:text-left pb-20 md:pb-32">
            
            {/* CHANGED: Increased text size for a bigger impact */}
            <h1 className="text-5xl md:text-8xl font-extrabold text-slate-900 leading-tight mb-4">
                Hi, I'm <span className="text-sky-500">Riya</span>
            </h1>

            <h2 className="text-2xl md:text-3xl text-slate-600 mb-8 h-10 md:h-auto">
                <TypeAnimation
                    sequence={[
                        'Frontend Developer', 1000,
                        'Problem Solver', 1000,
                        'Ranked Pupil on Codeforces', 1000,
                    ]}
                    wrapper="span"
                    speed={50}
                    className="text-sky-500"
                    repeat={Infinity}
                />
            </h2>
            <p className="text-lg text-slate-700 max-w-xl mx-auto md:mx-0 mb-8">
                I build beautiful, responsive, and user-friendly web applications. Turning complex problems into elegant digital experiences is my passion.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
                <a href="#contact" 
                className="bg-sky-500 text-white visited:text-white font-bold py-3 px-8 rounded-full 
                               hover:bg-sky-600 transition-all duration-300 text-lg 
                               hover:shadow-lg hover:translate-y-[-2px] hover:shadow-sky-500/50">
                    Get In Touch
                </a>
                <a href="https://drive.google.com/file/d/1stwsER4WUKiWAco5SG2EY3PG279uu941/view?usp=sharing" className="bg-yellow-400 text-slate-700 visited:text-white font-bold py-3 px-8 rounded-full 
                               hover:bg-yellow-500 transition-all duration-300 text-lg 
                               hover:shadow-lg hover:translate-y-[-2px] hover:shadow-yellow-400/50">
                    See My Resume 
                </a>
            </div>
        </div>

        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center pb-20 md:pb-32">
            <div className="relative group cursor-pointer">
                {/* Main Profile Image container */}
                <div className="w-[22rem] h-[26rem] md:w-[28rem] md:h-[34rem] bg-slate-200 flex items-center justify-center shadow-2xl shadow-sky-500/10"
                     style={{ borderRadius: '4rem 4rem 4rem 4rem' }}> {/* Custom rounded-top shape */}
                    <div className="w-[21rem] h-[25rem] md:w-[27rem] md:h-[33rem] bg-slate-400 overflow-hidden"
                         style={{ borderRadius: '3.7rem 3.7rem 3.7rem 3.7rem' }}> {/* Inner container for image with slightly smaller radius */}
                        <img
                            src={profileImage}
                            alt="Riya Das"
                            className="object-cover w-full h-full"
                            style={{ borderRadius: '3.7rem 3.7rem 0.3rem 0.3rem', objectPosition: 'center top' }} 
                        />
                    </div>
                </div>

                {/* Overlapping Border Image */}
                <img
                    src={profileImageBorder}
                    alt="Decorative Border"
                    className="absolute top-[-4rem] right-[-2rem] w-[18rem] h-[21rem] md:w-[22rem] md:h-[27rem] object-contain pointer-events-none transition-all duration-500 ease-in-out
                               transform group-hover:scale-110"
                />
            </div>
        </div>

    </section>
);
const About = () => (
    <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">About Me</h2>
            <div className="max-w-3xl mx-auto text-lg text-slate-700 leading-relaxed text-center">
                <p className="mb-6">
                    Hello! I'm Motivated and adaptable software engineer with strong 
                    foundations in C, C++, JavaScript,React and problem 
                    solving. Experienced in building full-stack applications and 
                    actively engaged in competitive programming. Fast learner 
                    & Passionate about developing scalable, efficient solutions 
                    while continuously learning new technologies.
                </p>
                <p className="mb-6">
                    I thrive on solving challenges and am always eager to learn new technologies. My goal is to not only write clean and efficient code but also to contribute to projects that have a meaningful impact.
                </p>
                <p>
                    <u>Education </u>
                </p>
                <p> BSc in CSE
                        Daffodil Institute of IT
                        | 2020 – present | Dhaka, Bangladesh
                </p>
                <p>
                    Throughout the program, I gained a deep 
                        understanding of key computer science 
                        concepts, such as algorithms, data structures, 
                        programming languages, and software 
                        development. I also learned about software 
                        engineering practices, providing a well
                        rounded education.
                </p>
            </div>
        </div>
    </section>
);
const Skills = () => (
    <section id="skills" className="py-20 bg-white">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">My Skills</h2>
            <div className="max-w-4xl mx-auto flex flex-col gap-12">
                {SKILLS_DATA.map(({ category, skills }) => (
                    <div key={category}>
                        <h3 className="text-xl font-bold text-slate-800 mb-6 text-center md:text-left">{category}</h3>
                        <div className="flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-10">
                            {skills.map((skill) =>
                                skill.type === 'progress' ? (
                                    <CircularProgress
                                        key={skill.name}
                                        percentage={skill.percentage}
                                        label={skill.name}
                                        size={80}
                                        strokeWidth={5}
                                    />
                                ) : (
                                    <ToolIcon
                                        key={skill.name}
                                        name={skill.name}
                                        imageUrl={skill.imageUrl}
                                    />
                                )
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);
const Projects = () => (
    <section id="projects" className="py-20 ">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">My Recent Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PROJECTS.map(project => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>
        </div>
    </section>
);
const Achievement = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    if (!ACHIEVEMENTS || ACHIEVEMENTS.length === 0) {
        return <section id="achievement"></section>;
    }
    const goToPrevious = () => {
        const isFirst = currentIndex === 0;
        const newIndex = isFirst ? ACHIEVEMENTS.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };
    const goToNext = () => {
        const isLast = currentIndex === ACHIEVEMENTS.length - 1;
        const newIndex = isLast ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };
    const firstCardIndex = currentIndex;
    const secondCardIndex = (currentIndex + 1) % ACHIEVEMENTS.length;
    const visibleAchievements = [ACHIEVEMENTS[firstCardIndex]];
    if (ACHIEVEMENTS.length > 1) {
        visibleAchievements.push(ACHIEVEMENTS[secondCardIndex]);
    }
    return (
        <section id="achievement" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">My Achievements</h2>
                <div className="relative flex items-center justify-center">
                    <button
                        onClick={goToPrevious}
                        className="absolute left-0 -translate-x-4 md:-translate-x-12 z-10 bg-slate-200 hover:bg-sky-500 hover:text-white text-slate-800 rounded-full p-3 shadow-lg transition-all duration-300"
                        aria-label="Previous Achievement"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                         {visibleAchievements.map((achievement, index) => (
                            <AchievementCard key={`${achievement.title}-${index}`} achievement={achievement} />
                        ))}
                    </div>
                    <button
                        onClick={goToNext}
                        className="absolute right-0 translate-x-4 md:translate-x-12 z-10 bg-slate-200 hover:bg-sky-500 hover:text-white text-slate-800 rounded-full p-3 shadow-lg transition-all duration-300"
                        aria-label="Next Achievement"
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
};
const Contact = () => (
    <section id="contact" className="py-20">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-4">Let's Connect</h2>
            <p className="text-center text-slate-700 max-w-2xl mx-auto mb-12">
                I'm currently open to new opportunities and collaborations. Feel free to reach out if you have a project in mind or just want to say hello!
            </p>
            <div className="text-center">
                 <a href="mailto:your.email@example.com" className="bg-slate-200 text-sky-700 font-semibold py-4 px-8 rounded-lg hover:bg-slate-300 transition-colors duration-300 text-lg shadow-lg">
                    riyaratri24@gmail.com
                </a>
            </div>
        </div>
    </section>
);
const Footer = () => (
    <footer className="bg-white py-8 border-t border-slate-200">
        <div className="container mx-auto px-6 text-center text-slate-500">
            <p>&copy; {new Date().getFullYear()} Riya Das. All rights reserved.</p>
            <p className="mt-2">Built with React & Tailwind CSS</p>
        </div>
    </footer>
);

// --- Main App Component ---
export default function App() {
    const [init, setInit] = useState(false);

    // 2. Corrected useEffect to initialize the engine
    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine); // <-- loads the slim engine
        }).then(() => {
            setInit(true);
        });
    }, []);

    const particlesLoaded = (container) => {
        console.log("Particles container loaded", container);
    };

    return (
        <div className="bg-white min-h-screen font-sans text-slate-800">
            {/* Render particles only after engine is initialized */}
            {init && (
                <Particles
                    id="tsparticles"
                    particlesLoaded={particlesLoaded}
                    options={particlesOptions}
                />
            )}
            
            <div className="relative z-10"> 
                <Header />
                <main>
                    <Hero />
                    <Skills />
                    <Projects />
                    <Achievement/>
                    <About />
                    <Contact />
                </main>
                <Footer />
            </div>
        </div>
    );
}
