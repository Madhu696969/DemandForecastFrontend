export default function FeatureGuide({ what, how, output }) {
  const sections = [
    { title: 'What it is', description: what },
    { title: 'How to use it', description: how },
    { title: 'What you get', description: output },
  ]

  return (
    <section className="feature-guide" aria-label="Page guide">
      {sections.map((section) => (
        <article key={section.title}>
          <h2>{section.title}</h2>
          <p>{section.description}</p>
        </article>
      ))}
    </section>
  )
}
