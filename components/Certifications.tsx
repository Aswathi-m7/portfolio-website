import { certifications } from "@/data/certifications";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="min-h-screen px-6 py-20 lg:px-20"
    >
      <h2 className="mb-16 text-center text-4xl font-bold">
        Certifications
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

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
  link: string;
};

type CertificationCardProps = {
  certificate: Certification;
};

function CertificationCard({
  certificate,
}: CertificationCardProps) {
  return (
    <div className="rounded-2xl border p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">

      <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
        {certificate.category}
      </span>

      <h3 className="mt-5 text-xl font-bold">
        {certificate.title}
      </h3>

      <p className="mt-2 text-gray-600">
        {certificate.issuer}
      </p>

      <a
        href={certificate.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block rounded-lg bg-black px-4 py-2 text-white transition hover:bg-gray-800"
      >
        View Certificate
      </a>

    </div>
  );
}