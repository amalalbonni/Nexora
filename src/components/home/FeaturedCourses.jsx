
import Button from "../common/Button";
import "./FeaturedCourses.css";
import courses from "../../data/courses";

 

function FeaturedCourses() {
  return (
    <section className="featured-courses" id="featured-courses">
      <div className="featured-heading">
        <span className="section-eyebrow">LEARN SOMETHING NEW</span>
        <h2>Featured Courses</h2>
        <p>
          Explore new skills and take the next step in your learning journey.
        </p>
      </div>

      <div className="courses-stack">
        {courses.filter((course) => course.featured).map((course, index) => (
          <article
           className={`course-stack-card ${
            index % 2 === 0 ? "overlay-dark" : "overlay-light"
                 }`}
            key={course.id}
            style={{ zIndex: index + 1 }}
             >
            <div
              className="course-card-image"
              style={{ backgroundImage: `url("${course.image}")` }}
            />

            <div className="course-card-overlay" />

            <div className="course-card-content">
              <div className="course-card-top">
                <span className="course-number">{course.number}</span>
                <span className="course-category">{course.category}</span>
              </div>

              <div className="course-card-bottom">
                <span className="course-level">{course.level}</span>

                <h3>{course.title}</h3>

                <p>{course.description}</p>

                <Button to={`/courses/${course.id}`}>
                  Explore Course
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
       <div className="featured-courses-action">
          <Button to="/courses">
           View All Courses
         </Button>
       </div>
    </section>
  );
}

export default FeaturedCourses;
