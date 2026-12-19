
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import logo from "../../assets/images/nexora-logo.png";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src={logo} alt="Nexora" />
            </Link>

            <p>
              Empowering learners with the knowledge and skills
              to grow, achieve, and shape their future.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/about">About Us</Link>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <Link to="/courses?category=web-development">
              Web Development
            </Link>
            <Link to="/courses?category=ai-technology">
              AI & Technology
            </Link>
            <Link to="/courses?category=ui-ux-design">
              UI/UX Design
            </Link>
            <Link to="/courses">
              All Courses
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Nexora. All rights reserved.
          </p>

          <Link to="/" className="footer-back-top">
            Back to top ↑
          </Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
