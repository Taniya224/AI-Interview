function Hero() {
  return (
    <section className="hero">
      <h1>
        Crack Interviews
        <br />
        With AI
      </h1>

      <p>
        Experience realistic AI-powered mock interviews,
        receive detailed feedback,
        and land your dream job faster.
      </p>

      <div className="hero-buttons">
        <button className="gold-btn">
          Start Free Trial
        </button>

        <button className="outline-btn">
          Watch Demo
        </button>
        <div className="dashboard-preview">
  <h3>Interview Performance</h3>

  <div className="score-row">
    <span>Technical Skills</span>
    <span>92%</span>
  </div>

  <div className="score-row">
    <span>Communication</span>
    <span>88%</span>
  </div>

  <div className="score-row">
    <span>Confidence</span>
    <span>95%</span>
  </div>
</div>
      </div>
    </section>
  );
}

export default Hero;