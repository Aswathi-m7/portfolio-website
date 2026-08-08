import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen px-6 py-20 lg:px-20"
    >
      <h2 className="mb-16 text-center text-4xl font-bold">
        Experience
      </h2>

      <div className="relative border-l-4 border-gray-300 pl-10">

        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
          />
        ))}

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
    <div className="relative mb-16">

      <div className="absolute -left-[50px] h-6 w-6 rounded-full bg-blue-600 border-4 border-white"></div>

      <p className="text-sm text-gray-500">
        {experience.duration}
      </p>

      <h3 className="mt-2 text-2xl font-bold">
        {experience.role}
      </h3>

      <h4 className="text-lg font-medium text-blue-600">
        {experience.company}
      </h4>

      <p className="mt-4 text-gray-600">
        {experience.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {experience.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-gray-100 px-3 py-1 text-sm"
          >
            {tech}
          </span>
        ))}
      </div>

    </div>
  );
}