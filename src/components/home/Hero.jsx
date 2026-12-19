
import Button from "../common/Button";
import studentImage from "../../assets/images/hero-student.png";
import {
  Play,
  ChartNoAxesColumnIncreasing,
  UsersRound,
  Trophy,
} from "lucide-react";
import "./Hero.css";




function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-label">WELCOME TO NEXORA</span>

        <h1 className="hero-title">
         Learn Smarter
        </h1>

        <p className="hero-description">
          Discover new skills, explore your potential,
          and take your learning journey to the next level.
        </p>

        <div className="hero-actions">
          <Button to="/courses">Explore Courses</Button>

  <Button to="/about" variant="outline">
    Discover More
  </Button>
        </div>
      </div>

<div className="hero-visual">
  <div className="hero-energy energy-one" />
  <div className="hero-energy energy-two" />

  <img
    src={studentImage}
    alt="Nexora student"
    className="hero-student"
  />

  {/* Left top card */}
  <div className="info-card card-left-top">
    <span className="card-eyebrow">LEARN ANYTHING</span>
    <h3>Build Real Skills with Courses That Matter</h3>

    <div className="mini-feature">
      <Play size={17} />
      <span>High-Quality Learning</span>
    </div>
    <div className="mini-feature">
      <ChartNoAxesColumnIncreasing size={17} />
      <span>Flexible Learning Paths</span>
    </div>
    <div className="mini-feature">
      <UsersRound size={17} />
      <span>Expert-Led Courses</span>
    </div>
  </div>

  {/* Left middle card */}
  <div className="info-card card-left-middle">
    <h3>Why Learners Choose Us</h3>
    <p>Everything you need to grow your skills.</p>

    <div className="mini-feature">
      <UsersRound size={17} />
      <span>Supportive Learning Community</span>
    </div>
    <div className="mini-feature">
      <Trophy size={17} />
      <span>Recognized Certificates</span>
    </div>
    <div className="mini-feature">
      <Play size={17} />
      <span>Practical Video Lessons</span>
    </div>
  </div>

  {/* Left bottom card */}
  <div className="info-card card-left-bottom">
    <div className="certificate-icon">
      <Trophy size={30} />
    </div>
    <h3>Your Learning Journey</h3>
    <p>Complete courses and celebrate your achievements.</p>
    <span className="certificate-status">Certificate of Completion</span>
  </div>

  {/* Right top card */}
  <div className="info-card card-right-top">
    <h3>Learn Anytime, Anywhere</h3>
    <p>Learning that fits your lifestyle.</p>
    <div className="community-avatars">
      <span>JD</span>
      <span>AM</span>
      <span>SK</span>
      <span>+</span>
    </div>
    <strong>Join our learning community</strong>
  </div>

  {/* Right bottom card */}
  <div className="info-card card-right-bottom">
    <div className="course-tags">
      <span>BEST SELLER</span>
      <span>ONLINE COURSE</span>
    </div>

    <div className="course-preview">
      <Play size={30} fill="currentColor" />
      <span>Featured Course</span>
    </div>

    <div className="course-details">
      <h3>Explore New Skills and Grow Your Career</h3>
      <p>★ 4.9 &nbsp; | &nbsp; 1,200+ learners</p>
      <p>◷ Self-paced learning</p>
      <Button>Explore Course</Button>
      </div>
    </div>
  </div>

  
</section>
  );
}

export default Hero;
