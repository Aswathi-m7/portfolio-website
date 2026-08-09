import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section
  id="skills"
  className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12"
>
      {/* Heading */}
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Skills
        </h2>

        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Technologies and tools I use to build modern applications.
        </p>
      </div>

      <div className="flex flex-col-reverse gap-16 lg:flex-row">
        {/* Left Content */}
        <div className="mx-auto w-full max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2">
            <SkillCategory
              title="Languages"
              items={skills.languages}
            />

            <SkillCategory
              title="Frontend"
              items={skills.frontend}
            />

            <SkillCategory
              title="Backend"
              items={skills.backend}
            />

            <SkillCategory
              title="Database"
              items={skills.database}
            />

            <SkillCategory
              title="AI / ML"
              items={skills.ai}
            />

            <SkillCategory
              title="Tools"
              items={skills.tools}
            />
          </div>
        </div>

      </div>
    </section>
  );
}

type SkillCategoryProps = {
  title: string;
  items: string[];
};

function SkillCategory({
  title,
  items,
}: SkillCategoryProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      <h3 className="mb-5 text-xl font-semibold text-gray-900 dark:text-white">
        {title}
      </h3>

      <div className="flex flex-wrap gap-3">
        {items.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-gray-300 bg-gray-100 px-5 py-2 text-sm font-medium text-gray-700 transition-all duration-300 hover:scale-105 hover:bg-black hover:text-white dark:border-zinc-600 dark:bg-zinc-800 dark:text-gray-300 dark:hover:bg-white dark:hover:text-black"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}