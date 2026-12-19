
import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import "./FinalCTA.css";

function FinalCTA({
  eyebrow,
  title,
  highlight,
  description,
  buttonText,
  buttonTo,
  image,
  imageAlt,
  variant = "default",
  onButtonClick,
  isEnrolled = false,
}) {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`final-cta final-cta-${variant} ${
        isVisible ? "is-visible" : ""
      }`}
    >
      <div className="cta-glow cta-glow-one" />
      <div className="cta-glow cta-glow-two" />

      <div className="cta-panel">
        <div className="final-cta-content cta-content">
          <span className="cta-eyebrow">{eyebrow}</span>

          <h2>
            {title}
            {highlight && <span>{highlight}</span>}
          </h2>

          <p>{description}</p>

          <Button
            to={buttonTo}
            onClick={onButtonClick}
            variant={variant === "default" || variant === "home" ? "light" : undefined}
          >
            {buttonText}
          </Button>

          {isEnrolled && (
            <p className="final-cta-success">
              <span>✓</span> You have successfully enrolled in this course!
            </p>
          )}
        </div>

        <div className="cta-decoration cta-decoration-one" />
        <div className="cta-decoration cta-decoration-two" />

        {image && (
          <div className="final-cta-visual">
            <img src={image} alt={imageAlt || ""} />
          </div>
        )}
      </div>
    </section>
  );
}

export default FinalCTA;
