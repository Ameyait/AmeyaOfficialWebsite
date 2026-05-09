"use client";

export default function PortfolioProjectsSection() {
  const projects = [
    {
      title: "HR Solutions",
      description:
        "Our HR Solutions platform is designed to modernize and simplify workforce management through intelligent automation and centralized operational workflows. The platform enables organizations to efficiently manage employee records, payroll processing, attendance monitoring, leave requests, and secure document handling from a single integrated system. By reducing repetitive manual processes, the solution improves operational efficiency, minimizes administrative overhead, and enhances overall productivity across HR departments. Advanced role-based access controls and secure data management practices ensure that sensitive employee information remains protected while maintaining accessibility for authorized teams. The platform also supports detailed reporting, analytics, and workflow monitoring capabilities that help organizations make informed workforce decisions and improve internal process transparency. Built with scalability, flexibility, and long-term maintainability in mind, the solution can adapt to growing business requirements while delivering a seamless user experience across multiple organizational levels. The system is optimized for performance, reliability, and ease of use, making it suitable for startups, enterprises, and rapidly growing organizations seeking modern HR transformation solutions.",
    },
    {
      title: "CRT Platform",
      description:
        "The CRT Platform is a comprehensive campus recruitment and training solution developed to help students strengthen aptitude, coding, communication, and interview preparation skills through a structured digital learning environment. The platform offers interactive assessments, coding practice modules, mock interview simulations, performance analytics, and progress tracking systems designed to improve student placement readiness. Educational institutions and training organizations can efficiently monitor learning progress, evaluate performance metrics, and manage recruitment preparation activities using intuitive administrative dashboards and reporting tools. The platform encourages continuous learning through personalized practice sessions, real-time evaluation mechanisms, and guided improvement workflows that enhance student engagement and confidence. Built with scalability and accessibility in mind, the solution supports large numbers of users while maintaining smooth system performance and a consistent user experience. The CRT Platform bridges the gap between academic learning and real-world industry expectations by providing practical training experiences that prepare students for competitive hiring environments and modern recruitment processes.",
    },
    {
      title: "Voting Application",
      description:
        "The Voting Application is a secure and scalable digital election platform designed to modernize voting processes while ensuring transparency, reliability, and operational efficiency for organizations and institutions. The system supports secure voter authentication, candidate management, election scheduling, real-time vote tracking, and transparent result generation through a streamlined and user-friendly interface. Advanced security practices and monitoring mechanisms help maintain election integrity while protecting sensitive voting data and ensuring fair participation throughout the election lifecycle. The platform is engineered to handle high user activity during peak voting periods while delivering stable performance and uninterrupted accessibility across multiple devices and platforms. Administrators can efficiently manage election operations, monitor participation statistics, and generate accurate reports through centralized management tools and real-time analytics dashboards. The application simplifies traditional voting procedures by digitizing election workflows, reducing manual complexity, and improving operational transparency. Designed with scalability and long-term adaptability in mind, the solution is suitable for educational institutions, corporate organizations, associations, and communities seeking a modern and reliable digital voting experience.",
    },
  ];

  return (
    <section className="py-28 px-6 md:px-24 bg-white -mt-20">
      <div className="max-w-7xl mx-auto">
        {/* SECTION HEADER */}
        <div className="text-center mb-24">

          <h2 className=" md:text-4xl font-extrabold text-primary-text leading-tight">
            Our Projects
          </h2>

          <div className="w-24 h-1 bg-[#334EAC] mx-auto mt-6 rounded-full"></div>

          <p className="max-w-4xl mx-auto mt-8 text-xl leading-9 text-secondary-text">
            We design and develop scalable digital platforms that help
            organizations improve operational efficiency, strengthen user
            engagement, and accelerate digital transformation across multiple
            industries.
          </p>
        </div>

        {/* PROJECTS */}
        <div className="space-y-28">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="relative border-l-4 border-[#334EAC] pl-10"
            >
              {/* PROJECT NUMBER */}
              <div className="absolute -left-5 top-0 w-10 h-10 rounded-full bg-[#334EAC] text-white flex items-center justify-center font-bold shadow-lg">
                0{index + 1}
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-bold text-primary-text mb-8">
                {project.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-lg leading-10 text-secondary-text text-justify">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}