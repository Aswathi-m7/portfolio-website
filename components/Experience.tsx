import { experiences } from "@/data/experience";
export default function Experience() {
  return (
    <section
  id="experience"
  className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12"
>
      {/* Heading */}
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Experience
        </h2>

        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          My professional experience and industry exposure.
        </p>
      </div>

      <div className="flex flex-col-reverse gap-16 lg:flex-row">
        {/* Timeline */}
        <div className="lg:w-7/12">
          <div className="space-y-8">
            {experiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
              />
            ))}
          </div>
        </div>

        
      </div>
    </section>
  );
}

type Experience = {
  id: number;
  company: string;
  role: string;
  duration: string;
  description: string;
  technologies: string[];
};

type ExperienceCardProps = {
  experience: Experience;
};

function ExperienceCard({
  experience,
}: ExperienceCardProps) {
  return (
    <div className="relative mb-12 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      {/* Duration */}
      <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
        {experience.duration}
      </p>

      {/* Role */}
      <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
        {experience.role}
      </h3>

      {/* Company */}
      <h4 className="mt-1 text-lg font-semibold text-blue-600 dark:text-blue-400">
        {experience.company}
      </h4>

      {/* Description */}
      <p className="mt-5 leading-7 text-gray-600 dark:text-gray-400">
        {experience.description}
      </p>

      {/* Technologies */}
      <div className="mt-6 flex flex-wrap gap-3">
        {experience.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-gray-300 bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 transition-all duration-300 hover:bg-black hover:text-white dark:border-zinc-600 dark:bg-zinc-800 dark:text-gray-300 dark:hover:bg-white dark:hover:text-black"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}