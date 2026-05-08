"use client";

import React from "react";
import Text from "../common/Text";
import { FileText, GraduationCap, Vote } from "lucide-react";

export default function AiProjectsSection() {
  const projects = [
    {
      id: 1,
      title: "HR Solutions",
      description:
        "Simplify employee housing allowance management with automated HR calculation, document handling, and secure payroll integration.",
      icon: <FileText size={28} />,
    },
    {
      id: 2,
      title: "CRT Platform",
      description:
        "A smart campus recruitment training platform designed to help students improve aptitude, coding, and interview skills.",
      icon: <GraduationCap size={28} />,
    },
    {
      id: 3,
      title: "Voting Application",
      description:
        "A secure and modern digital voting system that enables transparent elections with real-time vote tracking and authentication.",
      icon: <Vote size={28} />,
    },
  ];

  return (
    <section className="px-6 md:px-12 lg:px-24 py-20 bg-white">
      {/* TOP CONTENT */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-4xl font-semibold text-primary-text">
          Our Projects
        </h2>

        <p className="text-base md:text-lg text-gray-600 mt-6 leading-relaxed">
          We build intelligent and scalable digital solutions that simplify
          operations, improve productivity, and create impactful user
          experiences across multiple industries.
        </p>
      </div>

      {/* PROJECT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="group border border-gray-200 rounded-2xl p-8 bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
          >
            {/* ICON */}
            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center text-white mb-6 ${
                index % 2 === 0 ? "bg-[#334EAC]" : "bg-[#608BC1]"
              }`}
            >
              {project.icon}
            </div>

            {/* TITLE */}
            <h3 className="text-xl font-semibold text-primary-text mb-4">
              {project.title}
            </h3>

            {/* DESCRIPTION */}
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
