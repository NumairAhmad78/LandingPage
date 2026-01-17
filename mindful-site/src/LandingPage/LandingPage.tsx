import "./MindfulLanding.css";

export default function MindfulLanding() {
  return (
    <div className="page">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-icon"></div>
          <span>Mindful</span>
        </div>

        <nav className="nav">
          <a href="#">Home</a>
          <a href="#">Services</a>
          <a href="#">Cases</a>
          <a href="#">Blog</a>
          <a href="#">Psychologist</a>
        </nav>

        <button className="contact-btn">Contact Us</button>
      </header>

      {/* Hero Section */}
      <main className="hero">
        {/* Left */}
        <div className="hero-text">
          <h1>
            The peace you need <br />
            starts deep in your mind.
          </h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div className="actions">
            <button className="primary-btn">Read More</button>
            <span className="phone">📞 +1 234 567 890</span>
          </div>

          <div className="search">
            <button className="dark-btn">Find a Psychologist</button>
            <button className="outline-btn">City or Distance</button>
          </div>
        </div>

        {/* Right */}
        <div className="hero-image">
          <div className="image-bg"></div>
           <img
            src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=1200&q=90"
            srcSet="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=600&q=90 600w, https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=1200&q=90 1200w, https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=2000&q=90 2000w"
            sizes="(max-width: 900px) 280px, 420px"
            alt="Psychologist"
          />
        </div>
      </main>
    </div>
  );
}