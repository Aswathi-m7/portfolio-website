import { certifications } from "@/data/certifications";
export default function Certifications() {
  return (
    <section
  id="certifications"
  className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12"
>
      {/* Heading */}
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
          Certifications
        </h2>

        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Certifications that strengthened my knowledge in AI, Cloud Computing,
          Cybersecurity, and Software Development.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((certificate) => (
          <CertificationCard
            key={certificate.id}
            certificate={certificate}
          />
        ))}
      </div>
    </section>
  );
}

type Certification = {
  id: number;
  title: string;
  issuer: string;
  category: string;
  date: string;
  link: string;
};

type CertificationCardProps = {
  certificate: Certification;
};

function CertificationCard({
  certificate,
}: CertificationCardProps) {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
      <div>
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 dark:bg-blue-900 dark:text-blue-300">
          {certificate.category}
        </span>

        <h3 className="mt-5 text-xl font-bold text-gray-900 dark:text-white">
          {certificate.title}
        </h3>

        <div className="mt-3">
  <p className="font-medium text-gray-700 dark:text-gray-300">
    {certificate.issuer}
  </p>

  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
    {certificate.date}
  </p>
</div>
      </div>

      <a
        href={certificate.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex w-fit rounded-xl bg-black px-5 py-2 text-white transition-all duration-300 hover:scale-105 hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
      >
        View Certificate
      </a>
    </div>
  );
}