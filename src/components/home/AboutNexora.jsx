
import {
  Rocket,
  Lightbulb,
  Handshake,
  Star,
} from "lucide-react";

import "./AboutNexora.css";

const values = [
  {
    number: "01",
    title: "Ambition",
    description:
      "Aim higher, challenge yourself, and turn your goals into achievements.",
    icon: Rocket,
  },
  {
    number: "02",
    title: "Innovation",
    description:
      "Explore new ideas and discover modern ways to learn and grow.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Trust",
    description:
      "Enjoy a reliable learning experience built around quality and support.",
    icon: Handshake,
  },
  {
    number: "04",
    title: "Distinction",
    description:
      "Develop valuable skills and create opportunities to stand out.",
    icon: Star,
  },
];

function AboutNexora() {
  return (
    <section className="about-nexora" id="about-nexora">
      <div className="about-nexora-container">

        {/* Section Introduction */}
        <div className="about-intro">
          <span className="about-eyebrow">
            GET TO KNOW NEXORA
          </span>

          <h2 className="about-title">
            Discover the Nexora Difference.
          </h2>

          <p className="about-description">
            Nexora brings quality education, practical skills,
            and inspiring learning experiences together to help
            you unlock your potential and achieve your goals.
          </p>
        </div>

        {/* Brand Values */}
        <div className="about-values">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article className="about-value" key={value.number}>
                <div className="about-value-icon">
                  <Icon size={30} strokeWidth={1.7} />
                </div>

                <span className="about-value-number">
                  {value.number}
                </span>

                <h3>{value.title}</h3>

                <p>{value.description}</p>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default AboutNexora;
