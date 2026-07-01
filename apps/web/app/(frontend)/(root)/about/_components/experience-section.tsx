const experiences = [
  {
    role: "NYSC Developer Intern",
    company: "Valdymas Intelligence",
    period: "August 2024 - Present",
    description:
      "Built and maintained reusable components with Next.js and TypeScript across various internal tools. Improved performance via SSR and code-splitting. Integrated APIs and contributed to enhancing the company’s WordPress website with custom features and plugin management.",
  },
  {
    role: "Frontend Developer",
    company: "Eduvacity",
    period: "October 2023 - November 2024",
    description:
      "Worked on eduvacity.com, a modern e-learning platform. Built responsive UI components with React and Tailwind CSS, and integrated Supabase for authentication, real-time data, and content management. Collaborated closely with design and product teams to improve learning experiences.",
  },
  {
    role: "Fullstack Developer",
    company: "Zsolutions",
    period: "July 2022 - August 2023",
    description:
      "Contributed to the development of Advanced School Manager, a web and mobile platform for managing core school operations like enrollment, attendance, grading, and reporting. Built REST APIs, integrated Cloudinary for media handling, and designed responsive interfaces using React and Material UI.",
  },
];

export default function AboutExperienceSection() {
  return (
    <section className="section-base">
      <div className="container-base">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 border-b pb-2">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div key={exp.role} className="bg-muted/40 rounded-xl p-6 shadow-sm border border-border">
              <h3 className="text-xl font-semibold mb-1">{exp.role}</h3>
              <p className="text-primary font-medium">{exp.company} | {exp.period}</p>
              <p className="mt-2 text-muted-foreground text-base">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
