/**
 * FeaturesSection Component
 * Displays three key service features with icons in Bootstrap cards.
 * Data is mapped from a static array.
 */

// Static features data
const featuresData = [
  {
    id: 1,
    title: "حجز سريع",
    description: "إتمام الحجز خلال دقائق.",
    icon: "⚡",
  },
  {
    id: 2,
    title: "أسعار مناسبة",
    description: "خطط متنوعة تناسب مختلف العملاء.",
    icon: "💰",
  },
  {
    id: 3,
    title: "دعم مستمر",
    description: "خدمة عملاء متاحة يوميًا.",
    icon: "🛎️",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" style={{ backgroundColor: "#f8fafc" }}>
      <div className="container">
        <h2 className="section-title">
          لماذا <span className="highlight">DriveNow</span>؟
        </h2>
        <p className="section-subtitle">نقدم لك أفضل تجربة تأجير سيارات في السوق</p>

        <div className="row g-4">
          {featuresData.map((feature) => (
            <div key={feature.id} className="col-md-6 col-lg-4">
              <div className="card h-100 feature-card">
                <div className="card-body">
                  <div className="feature-icon">{feature.icon}</div>
                  <h5 className="card-title">{feature.title}</h5>
                  <p className="card-text">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
