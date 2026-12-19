
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Star,
  ArrowLeft,
  Clock3,
  BookOpen,
  ChevronDown,
  PlayCircle,
} from "lucide-react";
import graduationImage from "../assets/images/graduation-cta.png";
import FinalCTA from "../components/common/FinalCTA";
import courses from "../data/courses";
import Button from "../components/common/Button";

import "./CourseDetails.css";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [openModules, setOpenModules] = useState([0]);
 const [isEnrolled, setIsEnrolled] = useState(false);
  const course = courses.find((item) => item.id === id);

  const toggleModule = (index) => {
    setOpenModules((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  if (!course) {
    return (
      <main className="course-not-found">
        <h1>Course Not Found</h1>
        <p>Sorry, we couldn't find the course you're looking for.</p>

        <Button onClick={() => navigate("/courses")}>
          Explore Courses
        </Button>
      </main>
    );
  }

  return (
    <main className="course-details-page">

      {/* Course Hero */}
      <section className="course-details-hero">
        <div className="course-details-content">

          <button
            className="course-back-button"
            onClick={() => navigate("/courses")}
          >
            <ArrowLeft size={17} />
            Back to Courses
          </button>

          <span className="course-details-category">
            {course.category}
          </span>

          <h1>{course.title}</h1>

          <p className="course-details-description">
            {course.description}
          </p>

          <div className="course-details-meta">
            <span>{course.level}</span>

            <span className="course-details-rating">
              <Star size={16} fill="currentColor" />
              {course.rating}
              <small>/ 5 Student Rating</small>
            </span>
          </div>

          <div className="course-details-price">
            ${course.price}
          </div>
         <Button onClick={() => setIsEnrolled(true)}>
            {isEnrolled ? "Enrolled Successfully" : "Enroll Now"}
         </Button>

           {isEnrolled && (
           <p className="enrollment-success">
           <span>✓</span> You have successfully enrolled in this course!
           </p>
           )}

        </div>

        <div className="course-details-image-wrapper">
          <img
            src={course.image}
            alt={course.title}
            className="course-details-image"
          />
        </div>
      </section>

      {/* Course Overview */}
      <section className="course-overview-section">

        <div className="course-section-heading">
          <span>COURSE OVERVIEW</span>
          <h2>Everything You Need to Know</h2>
          <p>
            Get a clear picture of what this course offers
            and what you will learn.
          </p>
        </div>

        <div className="course-overview-grid">

          <div className="course-overview-item">
            <div className="course-overview-icon">
              <Clock3 size={23} />
            </div>
            <div>
              <span>Course Duration</span>
              <h3>{course.duration}</h3>
            </div>
          </div>

          <div className="course-overview-item">
            <div className="course-overview-icon">
              <BookOpen size={23} />
            </div>
            <div>
              <span>Total Lessons</span>
              <h3>{course.lessonsCount} Lessons</h3>
            </div>
          </div>

          <div className="course-overview-item">
            <div className="course-overview-icon">
              <Star size={23} />
            </div>
            <div>
              <span>Course Level</span>
              <h3>{course.level}</h3>
            </div>
          </div>

        </div>
      </section>
{/* Learning Objectives */}
<section className="course-objectives-section">
  <div className="course-section-heading">
    <span>YOUR LEARNING OUTCOMES</span>
    <h2>What You Will Achieve</h2>
    <p>
      By the end of this course, you will be able to:
    </p>
  </div>

  <div className="course-objectives-list">
    {course.objectives.map((objective, index) => (
      <div className="course-objective-item" key={index}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <p>{objective}</p>
      </div>
    ))}
  </div>
</section>
     {/* Instructor */}
<section className="course-instructor-section">
  <div className="course-instructor-card">

    <div className="course-instructor-image-wrapper">
      <img
        src={course.instructor.image}
        alt={course.instructor.name}
        className="course-instructor-image"
      />
    </div>

    <div className="course-instructor-info">
      <span className="instructor-eyebrow">YOUR INSTRUCTOR</span>

      <h2>{course.instructor.name}</h2>

      <h3>{course.instructor.title}</h3>

      <p>{course.instructor.bio}</p>
    </div>

  </div>
</section>

      {/* Curriculum */}
      <section className="course-curriculum-section">

        <div className="course-section-heading">
          <span>WHAT YOU WILL LEARN</span>
          <h2>Course Curriculum</h2>
          <p>
            Explore the course modules and discover
            what each lesson covers.
          </p>
        </div>

        <div className="course-curriculum-list">

          {course.curriculum.map((module, index) => {
            const isOpen = openModules.includes(index);

            return (
              <div
                className={`curriculum-module ${isOpen ? "active" : ""}`}
                key={module.title}
              >

                <button
                  className="curriculum-module-header"
                  onClick={() => toggleModule(index)}
                  aria-expanded={isOpen}
                >
                  <div className="curriculum-module-title">
                    <span className="curriculum-module-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3>{module.title}</h3>
                      <span>
                        {module.lessons.length} Lessons
                      </span>
                    </div>
                  </div>

                  <ChevronDown
                    size={21}
                    className="curriculum-chevron"
                  />
                </button>

                {isOpen && (
                  <div className="curriculum-lessons">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <div
                        className="curriculum-lesson"
                        key={lesson}
                      >
                        <div className="curriculum-lesson-info">
                          <PlayCircle size={18} />
                          <span>{lesson}</span>
                        </div>

                        <span className="curriculum-lesson-number">
                          Lesson {lessonIndex + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            );
          })}

        </div>
      </section>
   {/* Final CTA */}
<FinalCTA
  variant="course"
  eyebrow="YOUR NEXT STEP STARTS HERE"
  title="Turn Your Knowledge Into Skills"
  image={graduationImage}
  imageAlt="Graduation cap, books and diploma"
  description="You're one step closer to achieving your learning goals. Join this course and start building skills that make a difference."
  buttonText={isEnrolled ? "Enrolled Successfully" : "Enroll Now"}
  onButtonClick={() => setIsEnrolled(true)}
  isEnrolled={isEnrolled}
/>
    </main>
  );
}

export default CourseDetails;
