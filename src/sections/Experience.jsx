const experiences = [
  {
    period: "Feb 2025 — May 2026",
    role: "Frontend Engineer",
    company: "Taigatech AB",
    description:
      "Developed and maintained a real-time industrial monitoring platform for sawmill production environments using React, TypeScript, Redux, and Next.js. Built reusable, responsive UI components and alert-driven dashboards used daily by operators, collaborating closely with .NET/C# backend teams on API design and data integration. Contributed to on-site system deployments that resulted in approximately 6–7% increase in production yield. Managed CI/CD pipelines via GitHub Actions for stable releases across environments.",
    technologies: [
      "React",
      "Redux",
      "Tailwind CSS",
      "Material Icons",
      "TypeScript",
      "Git",
      "Notion",
      "GitHub Actions",
      "ASP.NET Web API",
      "Python",
      "AWS EC2",
      "AWS Cognito",
      "Next.js",
    ],
    current: true,
  },
  {
    period: "Aug 2023 — Sept 2024",
    role: "Firmware Developer",
    company: "IBM ISDL (INDIA SYSTEMS DEVELOPMENT LAB)",
    description:
      "Led frontend development for OpenBMC Web UI, a Vue.js-based firmware interface enabling server hardware management at enterprise scale. Built and integrated high-performance UI components using React, Vue.js, Bootstrap-Vue-Next, and IBM's Carbon Design System to modernize legacy applications. Managed CI/CD pipelines via GitHub Actions across development, QA, and production environments. Took ownership of Agile processes including sprint planning, task estimation on Jira, daily scrums, and retrospectives with an offshore team. Provided technical guidance on code quality and test-driven development practices within a cross-functional team of 50+ engineers.",
    technologies: [
      "React",
      "Vue.js",
      "JavaScript",
      "Bootstrap-Vue-Next",
      "IBM's Carbon Design System",
      "Git",
      "Jira",
      "GitHub Actions",
      "SCSS",
    ],
    current: false,
  },
  {
    period: "Aug 2021 — Aug 2023 ",
    role: "Associate Consultant",
    company: "Infosys Limited",
    description:
      "Contributed to the modernization of enterprise retail applications for Macy's using React, TypeScript, Redux, Node.js, Material UI, and Firebase. Developed scalable frontend interfaces, supported backend integrations with Express.js, and collaborated across product, design, and engineering teams to improve performance, usability, and deployment reliability in an agile team.",
    technologies: [
      "React",
      "Redux",
      "TypeScript",
      "Material UI",
      "Bootstrap",
      "Git",
      "GitHub Actions",
      "Node JS",
      "Firebase",
      "Jira",
    ],
    current: false,
  },
  {
    period: "Mar 2020 — 2021",
    role: "Junior Software Developer",
    company: "Naico ITS PVT LTD",
    description:
      "Contributed to the development of customer-facing web platforms across logistics, agricultural, and public-sector domains using React, Angular, TypeScript, and Node.js. Designed responsive interfaces, collaborated on UI/UX implementation, supported backend integrations, and improved deployment reliability through CI/CD automation and testing workflows in agile development teams.",
    technologies: [
      "Vue.js",
      "JavaScript",
      "React",
      "Redux",
      "TypeScript",
      "Node JS",
      "Angular",
      "HTML",
      "CSS",
      "Bootstrap",
      "Vuetify",
      "Jest",
      "Git",
      "Jira",
      "Jenkins",
      "Java",
    ],
    current: false,
  },
  {
    period: "Sept 2019 — Mar 2020",
    role: "Trainee Developer (Intern)",
    company: "Quest Innovative Solutions Pvt Ltd",
    description:
      "Contributed to the development of enterprise web applications using React, JavaScript, Bootstrap, and RESTful APIs at Quest Innovative Solutions. Built responsive UI components, collaborated with cross-functional teams on frontend and backend integrations, and supported debugging, testing, and deployment activities within agile development environments.",
    technologies: ["JavaScript", "HTML", "CSS", "Python", "MongoDB", "Django", "Flux"],
    current: false,
  },
  {
    period: "Mar 2019 — Sept 2019",
    role: "Python developer Trainee (Intern)",
    company: "Cybrosys Technologies",
    description:
      "Completed a Python developer internship focused on Odoo ERP system development, PostgreSQL database management, and backend programming. Contributed to real-world project features, gaining practical experience in enterprise resource planning software, data querying, and team-based agile development.",
    technologies: ["JavaScript", "PostgreSQL", "Python", "Backbone.js", "Jira"],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/4 w-96
       h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span
            className="text-secondary-foreground text-sm
           font-medium tracking-wider uppercase animate-fade-in"
          >
            Career Journey
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold
           mt-4 mb-6 animate-fade-in animation-delay-100
            text-secondary-foreground"
          >
            Experience that{" "}
            <span className="font-serif italic font-normal text-white">
              {" "}
              speaks volumes.
            </span>
          </h2>

          <p
            className="text-muted-foreground
           animate-fade-in animation-delay-200"
          >
            A timeline of my professional growth, from curious beginner to
            senior engineer leading teams and building products at scale.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
                  {exp.current && (
                    <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  )}
                </div>

                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500`}
                  >
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
