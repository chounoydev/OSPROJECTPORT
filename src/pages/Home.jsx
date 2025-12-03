"use client";
import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";

export default function Home() {
  const portfolioItems = [
    {
      id: 1,
      title: "Online Shop",
      description:
        "Modern e-commerce mockup with product browsing, search, cart, and secure checkout.",
      link: "https://projectday.vercel.app/",
      openInNewTab: true,
    },
  ];

  return (
    <main className="font-pixel text-white bg-gray-900">
      <Header />

      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl mx-auto py-20 px-6 md:px-16">
        <div className="md:w-1/2 space-y-6">
          <p className="text-yellow-400 uppercase tracking-widest">
            Hello, I am John R. Degamo
          </p>
          <h1 className="text-6xl md:text-7xl font-bold leading-tight uppercase">
            HI! I'M <span className="text-cyan-400">JOHN</span>
          </h1>
          <p className="text-gray-300 max-w-lg">
            Web developer focused on responsive, efficient, and user-friendly websites.
          </p>
          <div className="flex space-x-4">
            <a
              href="#portfolio"
              className="px-6 py-3 bg-cyan-400 text-gray-900 font-bold rounded-sm hover:bg-cyan-500 transition-all"
            >
              VIEW PROJECTS
            </a>
            <a
              href="Modern Minimalist CV Resume.jpg"
              download
              className="px-6 py-3 border-2 border-yellow-400 text-yellow-400 font-bold rounded-sm hover:bg-yellow-400 hover:text-gray-900 transition-all"
            >
              DOWNLOAD Resume
            </a>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center md:justify-end mb-10 md:mb-0 relative w-80 h-80 md:w-96 md:h-96 border-4 border-blue-500 rounded-sm overflow-hidden">
          <img
            src="jan.jpg"
            alt="John Degamo"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* About Me Section */}
      <section
        id="about"
        className="bg-gray-800 rounded-sm max-w-5xl mx-auto p-10 my-16 border-4 border-blue-500"
      >
        <h2 className="text-sm tracking-widest text-yellow-400 mb-2 uppercase">
          ABOUT ME
        </h2>
        <h3 className="text-4xl font-bold mb-4 uppercase">
          I AM AVAILABLE FOR <span className="text-cyan-400">WEB DEV PROJECTS</span>
        </h3>
        <p className="text-gray-300 leading-relaxed">
          Hello, I’m John, a passionate web developer building responsive, efficient, and visually appealing websites using modern web technologies such as React, Next.js, and Tailwind CSS. I enjoy solving technical challenges and creating projects that make a difference.
        </p>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="my-16 max-w-7xl mx-auto px-6 md:px-0">
        <h2 className="text-sm tracking-widest text-yellow-400 mb-2 text-center uppercase">
          MY WORK
        </h2>
        <h3 className="text-5xl font-bold text-center mb-12 uppercase">
          RECENT PROJECTS
        </h3>
        <div className="grid md:grid-cols-2 gap-8">
          <ProjectCard
            title="FCFS Scheduler Simulator"
            description="Interactive CPU scheduling table showing waiting and turnaround times."
            link="/fcfs"
            openInNewTab={false}
          />
          {portfolioItems.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              link={project.link}
              openInNewTab={project.openInNewTab}
            />
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="bg-gray-800 rounded-sm max-w-5xl mx-auto p-10 my-16 border-4 border-blue-500 text-center"
      >
        <h2 className="text-sm tracking-widest text-yellow-400 mb-2 uppercase">
          CONTACT
        </h2>
        <h3 className="text-4xl font-bold mb-4 uppercase">
          Let's build something <span className="text-cyan-400">amazing</span>
        </h3>
        <p className="text-gray-300 mb-8">
          Reach out for collaborations, freelance projects, or just to say hello!
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <a
            href="mailto:johndegamo45@gmail.com"
            className="px-8 py-4 bg-cyan-400 text-gray-900 font-bold rounded-sm hover:bg-cyan-500 transition-all uppercase"
          >
            Send Email
          </a>
          <a
            href="tel:+639951249589"
            className="px-8 py-4 border-2 border-yellow-400 text-yellow-400 font-bold rounded-sm hover:bg-yellow-400 hover:text-gray-900 transition-all uppercase"
          >
            Call Me
          </a>
        </div>
      </section>

      <Footer />

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        .font-pixel {
          font-family: 'Press Start 2P', cursive;
        }
      `}</style>
    </main>
  );
}
