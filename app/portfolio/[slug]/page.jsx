import { projects } from "@/data/portfolio";
import PortfolioSlider from "@/components/PortfolioSlider";
import { notFound } from "next/navigation";
import Image from "next/image";   
import Link from "next/link";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function PortfolioDetail({
  params,
}) {
  const { slug } = await params;

  const project = projects.find(
    (project) => project.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="bg-white min-h-screen">
      {/* BACK BUTTON */}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        <Link
          href="/#portfolio"
          className="text-gray-500 hover:text-black transition"
        >
          ← Back to work
        </Link>
      </div>

      {/* TITLE */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16">
        <p className="text-sm text-gray-500 mb-3">
          {project.category}
        </p>

        <h1 className="text-3xl sm:text-4xl md:text-7xl font-bold leading-tight">
          {project.title}
        </h1>

        <p className="text-gray-600 text-base md:text-lg mt-6 max-w-2xl">
          {project.description}
        </p>
      </section>

      {/* MAIN IMAGE */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-16">
        <PortfolioSlider
          images={project.images || [project.image]}
          title={project.title}
          />
        </section>

      {/* PROJECT INFO */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24">
        <div className="grid md:grid-cols-3 gap-10 md:gap-16">
          {/* LEFT */}

          <div>
            <div className="mb-10">
              <p className="text-sm text-gray-400 mb-2">
                Client
              </p>

              <h3 className="font-medium text-lg">
                {project.client}
              </h3>
            </div>

            <div className="mb-10">
              <p className="text-sm text-gray-400 mb-2">
                Year
              </p>

              <h3 className="font-medium text-lg">
                {project.year}
              </h3>
            </div>

            <div>
              <p className="text-sm text-gray-400 mb-2">
                Services
              </p>

              <div className="flex flex-wrap gap-2">
                {project.services?.map((service) => (
                  <span
                    key={service}
                    className="px-4 py-2 rounded-full bg-gray-100 text-sm"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}

          <div className="md:col-span-2">
            <h2 className="text-2xl md:text-3xl font-semibold mb-6">
              Overview
            </h2>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              {project.description}
            </p>

            <p className="text-gray-600 leading-relaxed text-base md:text-lg mt-8">
              This project focused on combining
              aesthetics, usability, and performance
              into a seamless digital experience.
              Every interaction was carefully crafted
              to feel intuitive while maintaining a
              strong visual identity.
            </p>
          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-32">
        <div className="border-t pt-12">
          <p className="text-gray-500 mb-4">
            Interested in a similar project?
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
            Let's build something remarkable.
          </h2>
        </div>
      </section>
    </main>
  );
}