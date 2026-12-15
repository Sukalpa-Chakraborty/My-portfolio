import { ExternalLink, Github } from "lucide-react";

type Project = {
  type: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl: string;
  status: string;
  latest?: boolean;
};

const projects: Project[] = [
  {
    type: "Community Platform",
    name: "SEVA SETU — Connecting Communities With Compassion",
    description:
      "A community-focused platform that connects NGOs, volunteers, and people in need, making resource allocation and community support more organized and accessible.",
    technologies: ["Community Support", "NGO Network", "Resource Allocation"],
    liveUrl: "https://seva-setu-e717c.web.app",
    githubUrl: "https://seva-setu-e717c.web.app/",
    status: "Live",
    latest: true,
  },
  {
    type: "AI Career Platform",
    name: "Career Roadmap & Portfolio Builder",
    description:
      "A career-focused platform that helps students discover the right skills for their desired career path and build a personalised portfolio.",
    technologies: ["AI Career Roadmap", "Skill Discovery", "Portfolio Builder"],
    liveUrl: "https://skill-roadmap-90324.web.app",
    githubUrl: "https://skill-roadmap-90324.web.app/",
    status: "Live",
  },
  {
    type: "Education Platform",
    name: "ExamSphere — Online Exam Management",
    description:
      "I built ExamSphere independently to manage online exams for three roles. Teachers create and schedule exams, students take timed assessments and review results, and administrators manage users and classes.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Firebase Authentication", "Cloud Firestore"],
    liveUrl: "https://online-exam-management-s-a8527.web.app/",
    githubUrl: "https://github.com/Sukalpa-Chakraborty/Online-Exam-Management-System",
    status: "Live",
  },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 px-4">
      <div className="container max-w-4xl mx-auto">
        <p className="text-primary font-mono text-sm mb-3">// projects</p>
        <h2 className="text-4xl md:text-5xl font-bold mb-14">
          Featured <span className="text-gradient">projects</span>
        </h2>

        <div className="relative ml-2 border-l border-primary/30 md:ml-3">
          {projects.map((project, index) => (
            <article key={project.name} className="relative pb-12 pl-8 md:pl-10 last:pb-0">
              <span
                className={`absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full border-2 border-primary bg-background ${
                  index === 0 ? "bg-primary shadow-[0_0_14px_hsl(var(--primary))]" : ""
                }`}
                aria-hidden="true"
              />

              <div className="card-glass rounded-2xl p-6 md:p-7 hover-lift">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
                  <span className="font-mono text-sm text-primary">{project.type}</span>
                  <h3 className="text-xl md:text-2xl font-bold">{project.name}</h3>
                  {project.latest && (
                    <span className="rounded border border-primary/50 bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary">
                      featured
                    </span>
                  )}
                  <span className="rounded border border-emerald-400/50 bg-emerald-400/10 px-2 py-0.5 font-mono text-xs text-emerald-300">
                    {project.status}
                  </span>
                </div>

                <p className="leading-relaxed text-muted-foreground">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded border border-primary/30 bg-primary/5 px-2.5 py-1 font-mono text-xs text-primary"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-5 font-mono text-sm">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-primary"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /> Live demo
                  </a>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-primary"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
