/**
 * Hero Component
 * Main landing section with heading, description, and two CTA buttons.
 * Displays a hero image alongside the text content using Bootstrap grid.
 */
const Hero = () => {
  /**
   * Smooth scroll helper.
   */
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Hero car image (Unsplash - luxury car)
  const heroImage =
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80&auto=format&fit=crop";

  return (
    <section id="home" className="hero-section">
      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row align-items-center">
          {/* Text Column */}
          <div className="col-lg-6 mb-5 mb-lg-0">
            <h1 className="hero-title">
              استأجر سيارتك خلال <span className="highlight">دقائق</span>
            </h1>
            <p className="hero-desc">
              نوفر سيارات اقتصادية وعائلية وفاخرة بأسعار مناسبة وخدمة سريعة.
              اختر سيارتك المفضلة واستمتع بتجربة قيادة لا تُنسى مع DriveNow.
            </p>
            <div className="hero-buttons">
              <button
                className="btn btn-primary"
                onClick={() => scrollToSection("contact")}
              >
                احجز الآن
              </button>
              <button
                className="btn btn-outline-primary"
                onClick={() => scrollToSection("cars")}
              >
                شاهد السيارات
              </button>
            </div>
          </div>

          {/* Image Column */}
          <div className="col-lg-6">
            <div className="hero-image-wrapper">
              <img
                src={heroImage}
                alt="DriveNow Car Rental"
                className="img-fluid"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
