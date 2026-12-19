
import {
  Target,
  Eye,
  Lightbulb,
  Rocket,
  UsersRound,
  Award,
  BookOpen,
} from "lucide-react";
import aboutHero from "../assets/images/about-hero.png";
import Button from "../components/common/Button";
import experienceImage from "../assets/images/nexora-experience.png";
import graduationImage from "../assets/images/graduation-cta.png";
import FinalCTA from "../components/common/FinalCTA";
import "./About.css";
import InstructorSlider from "../components/about/InstructorSlider";
function About() {
  const values = [
    {
      icon: <Rocket size={25} />,
      title: "Ambition",
      description:
        "We encourage learners to aim higher and keep moving forward.",
    },
    {
      icon: <Lightbulb size={25} />,
      title: "Innovation",
      description:
        "We embrace new ideas and modern approaches to learning.",
    },
    {
      icon: <UsersRound size={25} />,
      title: "Community",
      description:
        "We believe learning becomes stronger when people grow together.",
    },
    {
      icon: <Award size={25} />,
      title: "Excellence",
      description:
        "We focus on meaningful learning experiences and quality education.",
    },
  ];

  const features = [
    {
      icon: <BookOpen size={24} />,
      title: "Practical Learning",
      description:
        "Explore courses designed to help you build useful, real-world skills.",
    },
    {
      icon: <UsersRound size={24} />,
      title: "Supportive Community",
      description:
        "Become part of a learning environment that encourages growth.",
    },
    {
      icon: <Award size={24} />,
      title: "Flexible Education",
      description:
        "Discover learning opportunities that fit your goals and pace.",
    },
  ];

  return (
    <main className="about-page">

      
{/* About Hero */}
<section className="about-hero"
   style={{ "--about-hero-image": `url(${aboutHero})` }}>
  <div className="about-hero-overlay"></div>

  <div className="about-hero-content">
   

    <h1>
      Empowering Minds.
      <span> Inspiring Futures.</span>
    </h1>

    <p>
      Nexora is a digital education platform that helps people
      develop new skills and expand their knowledge through
      engaging, innovative learning experiences and high-quality content.
    </p>

    <Button to="/courses">
      Explore Our Courses
    </Button>
  </div>
</section>


      {/* Mission & Vision */}
      <section className="about-purpose">
        <div className="about-section-heading">
          <span className="about-eyebrow">OUR PURPOSE</span>
          <h2>Learning With a Clear Direction</h2>
          <p>
            Everything we do begins with a belief in the power of
            knowledge and continuous growth.
          </p>
        </div>

        <div className="about-purpose-grid">
          <article className="about-purpose-card">
            <div className="about-card-icon">
              <Target size={28} />
            </div>
            <span>01 / OUR MISSION</span>
            <h3>Making Learning Meaningful</h3>
            <p>
              Our mission is to provide accessible and engaging
              educational experiences that help people develop
              practical skills and achieve their ambitions.
            </p>
          </article>

          <article className="about-purpose-card">
            <div className="about-card-icon">
              <Eye size={28} />
            </div>
            <span>02 / OUR VISION</span>
            <h3>Inspiring Continuous Growth</h3>
            <p>
              We envision a future where everyone has the opportunity
              to explore knowledge, embrace innovation, and unlock
              their full potential.
            </p>
          </article>
        </div>
      </section>

      {/* Our Values */}
      <section className="about-values">
        <div className="about-section-heading">
          <span className="about-eyebrow">WHAT DRIVES US</span>
          <h2>The Values Behind Nexora</h2>
          <p>
            Our values shape every learning experience we create.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value, index) => (
            <article className="about-value-card" key={value.title}>
              <div className="about-card-icon">
                {value.icon}
              </div>
              <span>0{index + 1}</span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

     
{/* Nexora Experience */}
<section
  className="about-why"
  style={{
    "--experience-image": `url(${experienceImage})`,
  }}
>
  <div className="about-why-content">
    <span className="about-eyebrow">THE NEXORA EXPERIENCE</span>

    <h2>A Better Way to Discover and Learn</h2>

    <p>
      We bring together carefully organized learning
      opportunities and a clear, comfortable experience
      to make your educational journey more rewarding.
    </p>
  </div>

  <div className="about-features-list">
    {features.map((feature) => (
      <article className="about-feature-item" key={feature.title}>
        <div className="about-card-icon">
          {feature.icon}
        </div>

        <div>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      </article>
    ))}
  </div>
</section>
<InstructorSlider />

{/* Long-term Goals */}
<section className="about-goals">
  <div className="about-section-heading">
    <span className="about-eyebrow">LOOKING AHEAD</span>
    <h2>Building a Future of Better Learning</h2>
    <p>
      Our long-term goals reflect our commitment to making
      learning more accessible, practical, and inspiring.
    </p>
  </div>

  <div className="about-goals-grid">
    <article className="about-goal-card">
      <div className="about-card-icon">
        <BookOpen size={26} />
      </div>
      <span>01</span>
      <h3>Expand Learning Opportunities</h3>
      <p>
        Continue growing our course selection to help learners
        explore more subjects and develop new skills.
      </p>
    </article>

    <article className="about-goal-card">
      <div className="about-card-icon">
        <UsersRound size={26} />
      </div>
      <span>02</span>
      <h3>Empower More Learners</h3>
      <p>
        Make quality education more accessible to people
        with different goals and learning needs.
      </p>
    </article>

    <article className="about-goal-card">
      <div className="about-card-icon">
        <Rocket size={26} />
      </div>
      <span>03</span>
      <h3>Inspire Lifelong Growth</h3>
      <p>
        Encourage continuous learning and help individuals
        stay ready for future opportunities.
      </p>
    </article>
  </div>
</section>

{/* Final CTA */}
<FinalCTA
  eyebrow="YOUR NEXT CHAPTER STARTS HERE"
  title="Ready to Take the Next Step?"
  description="Discover new possibilities and find the course that moves you closer to your goals."
  buttonText="Discover Courses"
  buttonTo="/courses"
  image={graduationImage}
  imageAlt="Graduation cap, books and diploma"
/>
     



    </main>
  );
}

export default About;
