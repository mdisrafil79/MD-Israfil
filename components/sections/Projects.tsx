"use client";
import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    name: "Money Tab",
    description:
      "MoneyTab is A bilingual (English/Bangla) personal finance tracker with dashboard, calendar, daily/monthly reports, multi-account management, transfers, loan tracking, search, filters, and bookmarks. Built with a reusable component structure and shared calculation logic, planned for future conversion into a mobile app.",
    image: "/images/projects/project-1.png",
    technologies: ["Next.js", "Node.js", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/mdisrafil79/Money-Tab",
    live: "https://money-tab-w.vercel.app/",
  },
  {
    name: "Doctor Appoinment",
    description:
      "Dr. Tanvir Ahmed Dental Care & Appointment Platform A modern, bilingual (Bangla & English) healthcare web application built with Next.js for a dental specialist. It showcases detailed dental treatments with transparent pricing, chamber schedules, patient testimonials, and features an interactive appointment booking system for both in-clinic visits and online video consultations.",
    image: "/images/projects/project-2.png",
    technologies: ["Next.js", "Node.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/mdisrafil79/dentist-app",
    live: "https://drtanbir.netlify.app/",
  },
  {
    name: "Dev Stack",
    description:
      "A web app to explore and compare frontend, backend, database, and tooling technologies, and build your ideal tech stack.",
    image: "/images/projects/project-2.png",
    technologies: ["React.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/mdisrafil79/Dev-Stack",
    live: "https://dev-stack-web26.vercel.app/",
  },
  {
    name: "BPL Dream",
    description:
      "A fantasy cricket app where users pick players within a coin budget and build their dream squad.",
    image: "/images/projects/project-3.png",
    technologies: ["React.js", "Node.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/mdisrafil79/BPL-Dream",
    live: "https://ultimate-dream-11cricket-team.netlify.app/",
  },
];

export default function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentProject = projects[currentIndex];

  const previousProject = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? projects.length - 1 : prev - 1
    );
  };

  const nextProject = () => {
    setCurrentIndex((prev) =>
      prev === projects.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="projects" className="projects section">
      <div className="container">

        {/* Section Heading */}
        <div className="projects-heading">
          <span className="section-label">
            MY WORK
          </span>

          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>

          <p className="section-description">
            Explore some of my recent projects,
            built with modern web technologies.
          </p>
        </div>

        {/* Project Slider */}
        <div className="project-slider">

          <div className="project-content">

            {/* Project Image */}
            <div className="project-image-wrapper">
              <Image
              src={currentProject.image}
                alt={`${currentProject.name} preview`}
                width={800}
                height={500}
                className="project-image"
              />
            </div>

            {/* Project Information */}
            <div className="project-info">

              <span className="project-counter">
                Project {String(currentIndex + 1).padStart(2, "0")} of{" "}
                {String(projects.length).padStart(2, "0")}
              </span>

              <h3 className="project-title">
                {currentProject.name}
              </h3>

              <p className="project-description">
                {currentProject.description}
              </p>

              {/* Technology Badges */}
              <div className="project-technologies">
                {currentProject.technologies.map((technology) => (
                  <span
                    className="project-tech"
                    key={technology}
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="project-actions">

                <a
                  href={currentProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-code-btn"
                >
                  <span>⌘</span>
                  Code ↗
                </a>

                <a
                  href={currentProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-btn"
                >
                  Live Preview ↗
                </a>

              </div>
            </div>

          </div>

          {/* Slider Navigation */}
          <div className="project-navigation">

            <button
              className="project-nav-btn"
              onClick={previousProject}
              aria-label="Previous project"
            >
              ← Previous
            </button>

            <div className="project-dots">
              {projects.map((project, index) => (
                <button
                  key={project.name}
                  className={`project-dot ${
                    currentIndex === index ? "active" : ""
                  }`}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to project ${index + 1}`}
                  aria-current={currentIndex === index ? "true" : undefined}
                />
              ))}
            </div>

            <button
              className="project-nav-btn"
              onClick={nextProject}
              aria-label="Next project"
            >
              Next →
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}
