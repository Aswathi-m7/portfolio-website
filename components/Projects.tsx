import Image from "next/image";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12"
    >
      {/* Heading */}
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Projects
        </h2>

        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          A collection of projects showcasing my skills in AI, Full Stack
          Development, and Software Engineering.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}

type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  featured: boolean;
  status: string;
  technologies: string[];
  github: string;
  demo: string;
};

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">
      <div className="p-5">
        {/* Featured */}
        {project.featured && (
          <span className="inline-block rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">
            ⭐ Featured
          </span>
        )}

        {/* Title */}
        <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
          {project.title}
        </h3>

        {/* Status */}
        <div className="mt-3">
          <StatusBadge status={project.status} />
        </div>

        {/* Technologies */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-gray-300 bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:border-zinc-600 dark:bg-zinc-800 dark:text-gray-300"
            >
              {tech}
            </span>
          ))}

          {project.technologies.length > 6 && (
            <span className="rounded-full border border-gray-300 bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:border-zinc-600 dark:bg-zinc-800 dark:text-gray-300">
              +{project.technologies.length - 6}
            </span>
          )}
        </div>

        {/* Expand on Hover */}
        <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:mt-5 group-hover:max-h-[700px] group-hover:opacity-100">
          {/* Image */}
          <div className="mb-4 overflow-hidden rounded-xl">
            <Image
              src={project.image}
              alt={project.title}
              width={700}
              height={450}
              className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Description */}
          <p className="text-sm leading-6 text-gray-600 dark:text-gray-400">
            {project.description}
          </p>

          {/* Buttons */}
          <div className="mt-6 flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              GitHub
            </a>

            {project.demo && project.demo !== "#" && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-blue-700"
              >
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

type StatusBadgeProps = {
  status: Project["status"];
};

function StatusBadge({ status }: StatusBadgeProps) {
  const colors: Record<Project["status"], string> = {
  Completed:
    "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
  Ongoing:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
  Planned:
    "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
};

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${colors[status]}`}
    >
      {status}
    </span>
  );
}