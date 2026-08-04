import "./index.css";

function App() {
  const plants = [
    {
      title: "Indoor Plants",
      image:
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
      description: "Beautiful plants for your home, office, and balcony.",
    },
    {
      title: "Flower Plants",
      image:
        "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80",
      description: "Colorful flowers to make your garden fresh and bright.",
    },
    {
      title: "Fruit Plants",
      image:
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80",
      description: "Grow healthy fruits at home with our quality saplings.",
    },
  ];

  return (
    <div className="index">
      <header className="navbar">
        <h2>Meenakshi Nursery Garden</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#plants">Plants</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="heroText">
          <h1>Fresh Plants For Your Garden</h1>
          <p>
            We provide indoor plants, flower plants, fruit plants, pots,
            fertilizers, and complete garden care.
          </p>
          <a href="#plants" className="button">View Plants</a>
        </div>
      </section>

      <section id="plants" className="plants">
        <h2>Our Plants</h2>

        <div className="plantGrid">
          {plants.map((plant) => (
            <div className="plantCard" key={plant.title}>
              <img src={plant.image} alt={plant.title} />
              <h3>{plant.title}</h3>
              <p>{plant.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* <section id="services" className="services">
        <h2>Our Services</h2>

        <div className="serviceGrid">
          <div>Garden Setup</div>
          <div>Plant Delivery</div>
          <div>Organic Fertilizers</div>
          <div>Plant Care Guidance</div>
        </div>
      </section> */}
      <section id="services" className="services">
  <div className="servicesHeader">
    <span>What We Offer</span>
    <h2>Our Services</h2>
    <p>
      Everything you need to create, grow, and maintain a beautiful green space.
    </p>
  </div>

  <div className="serviceGrid">
    <div className="serviceCard">
      <div className="serviceIcon">🌿</div>
      <h3>Garden Setup</h3>
      <p>We design and set up beautiful home gardens, balcony gardens, and indoor plant spaces.</p>
    </div>

    <div className="serviceCard">
      <div className="serviceIcon">🚚</div>
      <h3>Plant Delivery</h3>
      <p>Fresh and healthy plants delivered safely to your doorstep with proper care instructions.</p>
    </div>

    <div className="serviceCard">
      <div className="serviceIcon">🌱</div>
      <h3>Organic Fertilizers</h3>
      <p>Natural fertilizers that improve soil health and help your plants grow stronger.</p>
    </div>

    <div className="serviceCard">
      <div className="serviceIcon">🪴</div>
      <h3>Plant Care Guidance</h3>
      <p>Expert tips for watering, sunlight, pruning, repotting, and keeping your plants healthy.</p>
    </div>
  </div>
</section>


      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <p><strong>Email:</strong> nursery@example.com</p>
        <p><strong>Address:</strong> Garden Road, Your City</p>
      </section>

      <footer>
        <p>© 2026 meenakshi Nursery. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;