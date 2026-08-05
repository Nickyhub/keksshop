import { Link } from 'react-router-dom'
import './Banner.css'

function Banner() {
  return (
    <section className="banner">
      <h1>Die Keksmanufaktur</h1>
      <p>Handgemachte Keks, täglich frisch gebacken und zu deiner Haustür geliefert..</p>
      <Link to="/products">Shop Cookies</Link>
    </section>
  )
}

export default Banner