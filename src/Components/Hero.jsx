import developerImage from "../assets/developer-3d.png";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Left Side */}
      <div className="hero-content">

        <p className="hero-intro">
          HELLO, I'M REHAN BASNET
        </p>

        <h1>
          Crafting digital experiences
          <br />
          <span>with creativity and precision.</span>
        </h1>

        <p className="hero-role">
          Frontend Developer | Computing Student
        </p>

        <p className="hero-description">
          I enjoy turning ideas into clean, modern and
          user-friendly digital experiences through
          thoughtful design and development.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Let's Connect
          </a>
        </div>

      </div>

      {/* Right Side */}
      <div className="hero-image">
        <img
          src={developerImage}
          alt="3D illustration of a developer coding"
        />
      </div>

    </section>
  );
}

export default Hero;