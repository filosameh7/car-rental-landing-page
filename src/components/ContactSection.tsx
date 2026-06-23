/**
 * ContactSection Component
 * Displays contact info (phone, email, address) and a contact button.
 * When the button is clicked, a success message is shown using React state.
 */
import { useState } from "react";

const ContactSection = () => {
  // State to control success message visibility
  const [submitted, setSubmitted] = useState(false);

  /**
   * Handle the "تواصل معنا" button click.
   * Shows a success message that auto-hides after 5 seconds.
   */
  const handleContactClick = () => {
    setSubmitted(true);
    // Auto-hide after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">
          تواصل <span className="highlight">معنا</span>
        </h2>
        <p className="section-subtitle">نحن هنا لمساعدتك في أي وقت</p>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="contact-info-card">
              <div className="row g-4">
                {/* Phone */}
                <div className="col-md-4">
                  <div className="contact-item flex-md-column align-items-md-center text-md-center">
                    <div className="contact-icon">📞</div>
                    <div>
                      <div className="contact-label">الهاتف</div>
                      <p className="contact-value">
                        <a href="tel:01098765432">01098765432</a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="col-md-4">
                  <div className="contact-item flex-md-column align-items-md-center text-md-center">
                    <div className="contact-icon">✉️</div>
                    <div>
                      <div className="contact-label">البريد الإلكتروني</div>
                      <p className="contact-value">
                        <a href="mailto:booking@drivenow.com">
                          booking@drivenow.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="col-md-4">
                  <div className="contact-item flex-md-column align-items-md-center text-md-center">
                    <div className="contact-icon">📍</div>
                    <div>
                      <div className="contact-label">العنوان</div>
                      <p className="contact-value">القاهرة - مصر</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="text-center mt-4">
                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleContactClick}
                >
                  تواصل معنا
                </button>

                {/* Success Message */}
                {submitted && (
                  <div className="alert alert-success mt-3" role="alert">
                    ✅ تم استلام طلب التواصل بنجاح.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
