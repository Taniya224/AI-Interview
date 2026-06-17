function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        IntervueAI
      </div>

      <ul className="nav-links">
        <li>Features</li>
        <li>Pricing</li>
        <li>About</li>
      </ul>

      <button className="login-btn">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;