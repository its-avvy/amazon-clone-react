import heroImg from "../../assets/hero_image.jpg"
function Hero() {
  return (
    <div className="hero-section" style={{backgroundImage:`url(${heroImg})`}}>
      <div className="hero-msg">
        <p>
          You are on amazon.com. You can also shop on Amazon India for millions
          of products with fast local delivery.
        </p>
      </div>
    </div>
  );
}

export default Hero;