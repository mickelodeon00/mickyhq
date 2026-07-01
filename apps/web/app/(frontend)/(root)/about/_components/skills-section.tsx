import { Badge } from "@hq/ui/components/badge";

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Supabase",
  "PostgreSQL",
  "Tailwind CSS",
  "HTML/CSS",
  "Git",
  "AWS",
];

export default function AboutSkillsSection() {
  return (
    <section className="section-base relative">
      <div className="container-base relative z-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="inline-block w-2 h-7 bg-primary rounded-full" />
          <span className="uppercase tracking-widest text-xs font-semibold text-primary">Skills & Tech</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4 mt-4">
          {skills.map((skill) => (
            <Badge
              key={skill}
              variant="secondary"
              className="text-sm py-8 px-4 shadow-sm w-full text-center"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </div>
      {/* Accent shape */}
      <div className="absolute -top-10 left-0 w-60 h-60 bg-primary/10 rounded-full blur-2xl z-0" aria-hidden />
    </section>
  );
}
