
import { Star} from "lucide-react";
import Button from "../common/Button";
import "./CourseCard.css";

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <div className="course-card-image-wrapper">
        <img
          src={course.image}
          alt={course.title}
          className="course-card-image"
          loading="lazy"
        />

        <span className="course-card-category">
          {course.category}
        </span>
      </div>

      <div className="course-card-content">
        <div className="course-card-meta">
          <span className="course-card-level">
            {course.level}
          </span>

          <span className="course-card-rating">
            <Star size={15} fill="currentColor" />
            {course.rating}
          </span>
        </div>

        <h3>{course.title}</h3>

        <p>{course.description}</p>

        <div className="course-card-footer">
          <span className="course-card-price">
            ${course.price}
          </span>

          <Button to={`/courses/${course.id}`}>
            View Details
          </Button>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
