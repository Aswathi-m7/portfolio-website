import Image from "next/image";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-20 lg:px-20"
    >
      <h2 className="mb-16 text-center text-4xl font-bold">
        Projects
      </h2>

      <div className="grid gap-8 md:grid-cols-2">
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
    <div className="overflow-hidden rounded-2xl border bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <Image
        src={project.image}
        alt={project.title}
        width={700}
        height={400}
        className="h-56 w-full object-cover"
      />

      <div className="p-6">

        {project.featured && (
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">
            ⭐ Featured
          </span>
        )}

        <h3 className="mt-4 text-2xl font-bold">
          {project.title}
        </h3>

        <p className="mt-4 text-gray-600">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-gray-100 px-3 py-1 text-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <StatusBadge status={project.status} />
        </div>

        <div className="mt-8 flex gap-4">

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-black px-4 py-2 text-white transition hover:bg-gray-800"
          >
            GitHub
          </a>

          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border px-4 py-2 transition hover:bg-black hover:text-white"
          >
            Live Demo
          </a>

        </div>

      </div>

    </div>
  );
}

function StatusBadge({ status }: { status: string }) {

  let color = "";

  if (status === "Completed") {
    color = "bg-green-100 text-green-700";
  }

  else if (status === "Ongoing") {
    color = "bg-yellow-100 text-yellow-700";
  }

  else {
    color = "bg-blue-100 text-blue-700";
  }

  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-medium ${color}`}
    >
      {status}
    </span>
  );
}