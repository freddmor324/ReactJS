import CartWidget from "../CartWidget/CartWidget";
import "./NavBar.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>⚽ SportZone</h1>
      </div>
      <ul className="navbar-nav">
        <li className="nav-item">
          <a href="/" className="nav-link">Inicio</a>
        </li>
        <li className="nav-item">
          <a href="/futbol" className="nav-link">Fútbol</a>
        </li>
        <li className="nav-item">
          <a href="/basketball" className="nav-link">Basketball</a>
        </li>
        <li className="nav-item">
          <a href="/running" className="nav-link">Running</a>
        </li>
        <li className="nav-item">
          <a href="/fitness" className="nav-link">Fitness</a>
        </li>
      </ul>
      <CartWidget />
    </nav>
  );
};

export default NavBar;
