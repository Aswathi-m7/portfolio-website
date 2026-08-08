import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen px-6 py-20 lg:px-20"
    >
      <h2 className="mb-16 text-center text-4xl font-bold">
        Skills
      </h2>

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
    <div className="mb-10">
      <h3 className="mb-4 text-2xl font-semibold">
        {title}
      </h3>

      <div className="flex flex-wrap gap-4">
        {items.map((skill) => (
          <span
            key={skill}
            className="rounded-full border px-5 py-2 transition hover:bg-black hover:text-white"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}