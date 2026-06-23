/**
 * Header Component
 * Responsive navigation bar with Bootstrap navbar.
 * Contains logo (English for brand), RTL nav links, and a CTA button.
 * Uses Bootstrap's RTL CSS for proper Arabic layout.
 */
const Header = () => {
  /**
   * Smooth scroll to a given section id.
   * Collapses the mobile navbar after clicking a link.
   */
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    // Collapse mobile menu
    const navCollapse = document.getElementById("navbarNav");
    if (navCollapse && navCollapse.classList.contains("show")) {
      navCollapse.classList.remove("show");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container">
        {/* Logo (brand stays in English) */}
        <a
          className="navbar-brand"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          DriveNow
        </a>

        {/* Mobile toggle button (Bootstrap data attributes) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible nav links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a
                className="nav-link"
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("home");
                }}
              >
                الرئيسية
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link"
                href="#cars"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("cars");
                }}
              >
                السيارات
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link"
                href="#features"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("features");
                }}
              >
                المميزات
              </a>
            </li>
            <li className="nav-item">
              <a
                className="nav-link"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("contact");
                }}
              >
                تواصل معنا
              </a>
            </li>
          </ul>

          {/* CTA Button */}
          <div className="d-flex">
            <button
              className="btn btn-primary"
              onClick={() => scrollToSection("contact")}
            >
              احجز الآن
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
