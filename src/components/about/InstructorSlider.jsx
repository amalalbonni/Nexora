
import courses from "../../data/courses";
import "./InstructorSlider.css";

function InstructorSlider() {
  const instructors = [
    ...new Map(
      courses.map((course) => [
        course.instructor.name,
        course.instructor,
      ])
    ).values(),
  ];

  return (
    <section className="instructors-section">
      <div className="instructors-heading">
        <span className="about-eyebrow">MEET THE EXPERTS</span>
        <h2>Learn From Our Instructors</h2>
        <p>
          Meet the passionate experts behind your learning journey.
        </p>
      </div>

      <div className="instructors-slider">
        <div className="instructors-track">
          {[0, 1].map((group) => (
            <div
              className="instructors-group"
              key={group}
              aria-hidden={group === 1 ? "true" : undefined}
            >
              {instructors.map((instructor) => (
                <article
                  className="instructor-item"
                  key={`${group}-${instructor.name}`}
                >
                  <div className="instructor-image-wrapper">
                    <img
                      src={instructor.image}
                      alt={
                        group === 0
                          ? instructor.name
                          : ""
                      }
                    />
                  </div>

                  <h3>{instructor.name}</h3>
                  <p>{instructor.title}</p>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InstructorSlider;
