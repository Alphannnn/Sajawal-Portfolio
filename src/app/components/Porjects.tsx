"use client";

import React, { useState } from "react";
import Image from "next/image";

interface Project {
  title: string;
  image: string;
  category: string;
  tech: string;
  link: string;
}

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");

  const projectData: Project[] = [
    {
      title: "Hukam Express",
      image: "/images/hukamexpress.png",
      category: "Next.js",
      tech: "MongoDB , Typescript",
      link: "https://crunchicakelahore.com/",
    },
    {
      title: "InfoTecks",
      image: "/images/infotecks.png",
      category: "Next.js",
      tech: "HTML, CSS",
      link: "https://github.com/wareeshaburki/Camper-Cafe",
    },
    {
      title: "Emaan Mall",
      image: "/images/emaanmall.png",
      category: "Web",
      tech: "HTML, CSS",
      link: "https://github.com/wareeshaburki/Clothiverse",
    } 
  ];

  const categories: string[] = ["All", "Web", "Java", "C#"];

  const filteredProjects =
    filter === "All"
      ? projectData
      : projectData.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="scroll-mt-20 pt-15 md:pt-25 px-6 py-[100px] max-w-7xl mx-auto "
    >
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-[#AD46FF]">Projects</span>
          </h2>
          <p className="text-gray-400">
            A collection of my best work in software and web development.
          </p>
        </div>

        {/* <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                filter === cat
                  ? "bg-[#AD46FF] text-black font-bold"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div> */}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <div
            key={index}
            className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-[#2A37D1] transition-all"
          >
            <div className="h-48 relative overflow-hidden bg-gray-900">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <span className="absolute bottom-4 left-4 bg-[#AD46FF] text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                {project.category}
              </span>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-[#AD46FF] transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                Built with: {project.tech}
              </p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#AD46FF] text-sm font-bold hover:underline"
              >
                View Project ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
