export default function PageHero({ eyebrow, title, description, image }) {
  return <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(12,35,33,.78), rgba(12,35,33,.18)), url(${image})` }}>
    <div className="container page-hero-content"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>
  </section>
}