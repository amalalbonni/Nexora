
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import logo from "../../assets/images/nexora-logo.png";
import courses from "../../data/courses";
import "./Navbar.css";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);

  const location = useLocation();

  const isAboutPage = location.pathname === "/about";
  const isCoursesPage = location.pathname.startsWith("/courses");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(
        window.innerWidth > 768 && window.scrollY > 40
      );
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  
  const toggleCourses = () => {
    setIsCoursesOpen((prev) => !prev);
  };
  const closeMenus = () => {
  setIsMobileMenuOpen(false);
  setIsCoursesOpen(false);
};

  return (
    <header
      className={`site-header ${
        isScrolled ? "scrolled" : ""
      } ${isAboutPage ? "about-header" : ""}`}
    >
      <div className="header-container">

        <Link to="/" className="header-logo">
          <img src={logo} alt="Nexora" />
        </Link>

        <nav className={`header-nav ${isMobileMenuOpen ? "mobile-open" : ""}`}>
          <NavLink to="/" end onClick={closeMenus}>Home</NavLink>

          <div className={`nav-dropdown ${isCoursesPage ? "active" : ""}`}>
            <button
              type="button"
              className="courses-trigger"
              onClick={toggleCourses}
              aria-expanded={isCoursesOpen}
            >
              Courses
              <ChevronDown
                size={15}
                className={isCoursesOpen ? "rotated" : ""}
              />
            </button>

            {isCoursesOpen && (
              <div className="courses-dropdown">
                <NavLink
                  to="/courses"
                  className="all-courses-link"
                  onClick={closeMenus}
                >
                  Explore All Courses
                  <ArrowRight size={15} />
                </NavLink>

                <div className="dropdown-divider" />

                {courses.map((course) => (
                  <NavLink
                    key={course.id}
                    to={`/courses/${course.id}`}
                    className="course-dropdown-link"
                    onClick={closeMenus}
                  >
                    <span>{course.number}</span>
                    {course.title}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/about" onClick={closeMenus}>About</NavLink>

          <Link to="/courses" className="mobile-cta" onClick={closeMenus}>
            Explore Courses
            <ArrowRight size={16} />
          </Link>
        </nav>

        <Link to="/courses" className="header-cta">
          <span>Explore Courses</span>
          <span className="header-cta-icon">
            <ArrowRight size={15} />
          </span>
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
