import './WhyUs.css'

function WhyUs() {
  const points = [
    { title: "Real Ingredients", text: "Butter, not margarine. Always." },
    { title: "Baked Fresh", text: "Ordered today, baked tomorrow." },
    { title: "Small Batch", text: "No factories, just our kitchen." },
  ]

  return (
    <section className="whyus">
      <h2>Why Crumb & Co.</h2>
      <ul>
        {points.map((point) => (
          <li key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default WhyUs