import styles from "./Navbar.module.css";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSectionClick = (sectionId) => {
    if (location.pathname === "/") {
      const section = document.getElementById(sectionId);
      section?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: sectionId } });
    }
  };

  return (
    <nav className={`navbar navbar-expand-lg ${styles.customNav}`}>
      <div className="container-fluid px-4">
        <NavLink className="navbar-brand text-white fw-bold fs-2" to="/">
          <img
            src="https://janpro-ksa.com/_next/static/media/englishLogo.ce71f120.svg"
            alt="Jano Pro Logo"
            className={styles.logo}
          />
        </NavLink>

        <button
          className="navbar-toggler bg-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className={`navbar-nav mx-auto mb-2 mb-lg-0 ${styles.navLinks}`}>
            <li className="nav-item">
              <button
                type="button"
                onClick={() => handleSectionClick("home")}
                className={`nav-link ${styles.link} ${styles.navButton}`}
              >
                Home
              </button>
            </li>

            <li className="nav-item">
              <button
                type="button"
                onClick={() => handleSectionClick("who-we-are")}
                className={`nav-link ${styles.link} ${styles.navButton}`}
              >
                Who we are
              </button>
            </li>

            <li className="nav-item">
              <NavLink to="/our-services" className={`nav-link ${styles.link}`}>
                Our services
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/branches" className={`nav-link ${styles.link}`}>
                Branches
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/innovation" className={`nav-link ${styles.link}`}>
                Innovation
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/blog" className={`nav-link ${styles.link}`}>
                Blog
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/franchise" className={`nav-link ${styles.link}`}>
                Franchise
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/careers" className={`nav-link ${styles.link}`}>
                Careers
              </NavLink>
            </li>
          </ul>

          <div className={`d-flex align-items-center gap-3 ${styles.rightSide}`}>
            <button className={`btn ${styles.quoteBtn}`}>
              Request for free quotation
            </button>

            <div className={styles.langSwitcher}>
              <button className={`${styles.langBtn} ${styles.langActive}`}>
                EN
              </button>
              <button className={styles.langBtn}>AR</button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}