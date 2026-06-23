/**
 * CarsSection Component
 * Displays available cars in Bootstrap cards using a grid layout.
 * Data is stored in a static array and rendered with Array.map().
 */

// Static cars data
const carsData = [
  {
    id: 1,
    name: "Toyota Corolla",
    price: 40,
    image:
      "https://images.unsplash.com/photo-1626072557464-90403d788e8d?q=80&w=928&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "سيارة سيدان اقتصادية ممتازة، مثالية للتنقل اليومي والرحلات العائلية الصغيرة.",
  },
  {
    id: 2,
    name: "Hyundai Elantra",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&q=80&auto=format&fit=crop",
    description:
      "تصميم عصري وأداء قوي مع مزايا أمان متطورة، خيار مثالي للعائلات والأعمال.",
  },
  {
    id: 3,
    name: "Kia Sportage",
    price: 60,
    image:
      "https://images.unsplash.com/photo-1688893287874-ac7fbd686c24?q=80&w=776&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:
      "سيارة SUV فاخرة بمساحة واسعة وتقنيات حديثة، مناسبة للرحلات الطويلة والمغامرات.",
  },
];

const CarsSection = () => {
  return (
    <section id="cars" style={{ backgroundColor: "#ffffff" }}>
      <div className="container">
        <h2 className="section-title">
          أسطول <span className="highlight">السيارات</span>
        </h2>
        <p className="section-subtitle">اختر السيارة المناسبة لك من مجموعتنا المتنوعة</p>

        <div className="row g-4">
          {carsData.map((car) => (
            <div key={car.id} className="col-md-6 col-lg-4">
              <div className="card h-100">
                <img
                  src={car.image}
                  className="card-img-top"
                  alt={car.name}
                  loading="lazy"
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{car.name}</h5>
                  <div className="price-tag">${car.price} / يوميًا</div>
                  <p className="card-text flex-grow-1">{car.description}</p>
                  <button
                    className="btn btn-outline-primary mt-auto w-100"
                    onClick={() => alert("عرض التفاصيل قريبًا!")}
                  >
                    عرض التفاصيل
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarsSection;
