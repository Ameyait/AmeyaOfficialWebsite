"use client";

/* ===================== Imports ===================== */
import Link from "next/link";
import Text from "../components/common/Text";
import PortfolioProjectsSection from "../components/home/PortfolioProjectsSection";

import {
  FaLaptopCode,
  FaMobileAlt,
  FaUsers,
  FaUniversity,
  FaRocket,
  FaCalendarAlt,
  FaMicrophone,
  FaUserTie,
  FaShoppingCart,
  FaTruck,
  FaHeartbeat,
  FaIndustry,
} from "react-icons/fa";

import {
  Lightbulb,
  ShieldCheck,
  Zap,
  Globe,
} from "lucide-react";

/* ===================== Theme Colors ===================== */
const COLORS = {
  primaryText: "var(--color-primary-text)",
  secondaryText: "var(--color-secondary-text)",
  primaryBg: "var(--color-primary-bg)",
  secondaryBg: "var(--color-secondary-bg)",
  tertiaryBg: "var(--color-tertiary-bg)",
  white: "var(--background)",
};

/* ===================== Static Data ===================== */

const WHY_CHOOSE_US = [
  {
    icon: <Lightbulb size={24} className="text-white" />,
    title: "Innovative Solutions",
    desc: "We leverage emerging technologies to build scalable digital products.",
  },
  {
    icon: <ShieldCheck size={24} className="text-white" />,
    title: "Trusted Partnership",
    desc: "We focus on long-term relationships and transparent collaboration.",
  },
  {
    icon: <Zap size={24} className="text-white" />,
    title: "Strong Engineering",
    desc: "Our team combines product thinking with strong engineering practices.",
  },
  {
    icon: <Globe size={24} className="text-white" />,
    title: "Scalable Architecture",
    desc: "Solutions built to scale as your business grows.",
  },
];

/* ===================== PROJECTS ===================== */

const PROJECTS = [
  {
    icon: FaLaptopCode,
    title: "Student Training and Management System",
    desc: "Platform used by colleges to manage training programs, student assessments and placement readiness.",
  },
  {
    icon: FaUsers,
    title: "Staff Management Solutions",
    desc: "Simple Staff Management System to manage employee profiles, payslips, holiday calendar, and leave tracking."
  },
  {
    icon: FaUniversity,
    title: "News App",
    desc: "Real-time news platform delivering personalized content, trending stories, and category-based updates with a seamless user experience.",
  },
  {
    icon: FaRocket,
    title: "Appointment Management System",
    desc: "Smart scheduling platform that allows users to book time slots, manage appointments, and streamline service-based operations efficiently.",
  },
  {
    icon: FaMicrophone,
    title: "Audio Streaming App",
    desc: "Content streaming platform for stories and podcasts with categorized discovery.",
  },
  {
    icon: FaCalendarAlt,
    title: "Consultation & Slot Booking System",
    desc: "Online booking system where professionals offer consultation slots and manage schedules.",
  },
  {
    icon: FaUserTie,
    title: "Creator connecting Platform",
    desc: "Platform where creators offer mentorship sessions, paid consultations and services.",
  },
];

const INDUSTRIES = [
  { icon: FaLaptopCode, title: "IT & Software" },
  { icon: FaShoppingCart, title: "Retail & E-commerce" },
  { icon: FaUniversity, title: "Finance & Banking" },
  { icon: FaTruck, title: "Logistics & Supply Chain" },
  { icon: FaHeartbeat, title: "Healthcare" },
  { icon: FaUsers, title: "Service Marketplace" },
  { icon: FaIndustry, title: "Manufacturing & ERP" },
];

/* ===================== Page Component ===================== */

export default function PortfolioPage() {
  return (
    <main
      className="min-h-screen font-sans"
      style={{ backgroundColor: COLORS.white, color: COLORS.secondaryText }}
    >

      {/* HERO */}
      <section
        className="px-6 md:px-24 py-32 text-center border-b-4 border-white shadow-inner"
        style={{ backgroundColor: COLORS.primaryBg, color: COLORS.primaryText }}
      >
        <p className="text-xl font-medium mb-3">
          Our Work
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          Real Products. <span style={{ color: COLORS.tertiaryBg }}>Real Impact.</span>
        </h1>

        <p className="mt-6 text-xl max-w-4xl mx-auto">
          Explore some of the digital platforms and applications we have designed and developed.
        </p>
      </section>

      {/* PROJECTS */}
      <section
        className="py-24 px-6 md:px-24"
        style={{ backgroundColor: COLORS.secondaryBg }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold mb-4" style={{ color: COLORS.primaryText }}>
            Featured Projects
          </h2>

          <p className="max-w-3xl mx-auto mb-16 text-lg">
            A selection of real-world platforms built across multiple domains.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-8 rounded-xl border border-gray-200 shadow-md hover:shadow-lg hover:-translate-y-1 transition text-left bg-white"
              >
                <Icon className="w-8 h-8 mb-4" style={{ color: COLORS.tertiaryBg }} />
                <h3 className="text-xl font-bold" style={{ color: COLORS.primaryText }}>
                  {title}
                </h3>
                <p className="mt-3 text-base">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <PortfolioProjectsSection />


      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 md:px-24 py-20">
        <div
          className="rounded-xl p-14 text-center shadow-2xl border-2"
          style={{
            background: `linear-gradient(135deg, ${COLORS.primaryBg}, ${COLORS.white})`,
            borderColor: COLORS.primaryText,
          }}
        >
          <h3 className="text-4xl md:text-5xl font-extrabold" style={{ color: COLORS.primaryText }}>
            Ready to Discuss Your Project?
          </h3>

          <p className="mt-4 text-xl max-w-xl mx-auto">
            Let's build something impactful together.
          </p>

          <div className="mt-8">
            <Link
              href="/contact"
              className="px-10 py-4 rounded-lg font-bold shadow-xl inline-block bg-primary-text text-white"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}