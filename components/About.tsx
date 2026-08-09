export default function About() {
  return (
    <section
  id="about"
  className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12"
>
      {/* Heading */}
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          About Me
        </h2>

        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          A brief introduction about who I am and what I enjoy building.
        </p>
      </div>

      <div className="flex flex-col gap-16 lg:flex-row">


        {/* Content */}
        <div className="mx-auto w-full max-w-6xl">
          <h3 className="text-center text-3xl font-bold text-gray-900 dark:text-white">
            Computer Science Engineering Student
          </h3>

          <p className="text-lg leading-9 text-gray-600 dark:text-gray-400">
            I'm a Computer Science Engineering student passionate about
            Artificial Intelligence, Full Stack Development, and solving
            real-world problems through technology. I enjoy designing
            applications that combine clean user experiences with practical,
            scalable solutions.
          </p>

          <p className="mt-6 text-lg leading-9 text-gray-600 dark:text-gray-400">
            My interests include Machine Learning, Web Development, Cloud
            Computing, and Data Structures & Algorithms. I continuously
            explore new technologies and enjoy turning ideas into real-world
            projects that improve both my technical skills and
            problem-solving ability.
          </p>

          {/* Highlights */}
          <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4">
            <Stat title="3+" subtitle="Major Projects" />
            <Stat title="10+" subtitle="Certifications" />
            <Stat title="AI" subtitle="Focus Area" />
            <Stat title="CSE" subtitle="Undergraduate" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
      <h4 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        {title}
      </h4>

      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        {subtitle}
      </p>
    </div>
  );
}