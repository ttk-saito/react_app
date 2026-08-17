import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    slug: "otagiri",
    name: "Otagiri",
    role: "Art Direction",
    title: "Luminous Objects",
    image: "/images/otagiri.jpg",
    tag: "BRANDING",
  },
  {
    slug: "furukawa",
    name: "Furukawa",
    role: "Web Design",
    title: "Slow Internet",
    image: "/images/furukawa.jpg",
    tag: "DIGITAL",
  },
  {
    slug: "saito",
    name: "Saito",
    role: "Photography",
    title: "Passing Places",
    image: "/images/saito.jpg",
    tag: "EDITORIAL",
  },
  {
    slug: "go",
    name: "Go",
    role: "Product Design",
    title: "Objects for Home",
    image: "/images/go.jpg",
    tag: "PRODUCT",
  },
  {
    slug: "fuku",
    name: "Fuku",
    role: "Visual Identity",
    title: "Common Ground",
    image: "/images/fuku.jpg",
    tag: "IDENTITY",
  },
];

export default function Home() {
  return (
    <>
      <section className="page-intro">
        <p className="eyebrow">TEAM PORTFOLIO / 2026</p>
        <h1>
          React App
          <br />
          by TeamB.
        </h1>
        <p className="intro-copy">データ</p>
      </section>
      <section className="dashboard-heading">
        <h2>
          Latest projects <span>(05)</span>
        </h2>
        <p>Explore all work ↓</p>
      </section>
      <section className="project-grid" aria-label="プロジェクト一覧">
        {projects.map((project, index) => (
          <Link
            href={`/projects/${project.slug}`}
            className="project-card"
            key={project.slug}
          >
            <div className="project-thumbnail">
              <Image
                src={project.image}
                alt={`${project.name} — ${project.title}`}
                className="thumbnail-image"
                fill
                sizes="(max-width: 520px) 100vw, (max-width: 800px) 50vw, 33vw"
              />
              <span className="thumbnail-number">0{index + 1}</span>
              <span className="thumbnail-tag">{project.tag}</span>
            </div>
            <div className="card-copy">
              <div>
                <p className="project-person">
                  {project.name} <span>/ {project.role}</span>
                </p>
                <h3>{project.title}</h3>
              </div>
              <span className="arrow">↗</span>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
