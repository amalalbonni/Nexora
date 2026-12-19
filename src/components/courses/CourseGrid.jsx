
import CourseCard from "./CourseCard";
import "./CourseGrid.css";

function CourseGrid({ courses }) {
  if (courses.length === 0) {
    return (
      <div className="courses-empty-state">
        <h3>No Courses Found</h3>
        <p>
          We couldn't find any courses matching your search.
          Try changing your search or category filter.
        </p>
      </div>
    );
  }

  return (
    <div className="course-grid">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

export default CourseGrid;
