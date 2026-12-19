
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import courses from "../data/courses";
import categories from "../data/categories";

import CourseFilters from "../components/courses/CourseFilters";
import CourseSort from "../components/courses/CourseSort";
import CourseGrid from "../components/courses/CourseGrid";

import "./Courses.css";

function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryFromUrl = searchParams.get("category") || "all";
  const [searchTerm, setSearchTerm] = useState("");
  
  const [sortBy, setSortBy] = useState("default");

  const isValidCategory =
  categoryFromUrl === "all" ||
  categories.some((category) => category.id === categoryFromUrl);

const selectedCategory = isValidCategory ? categoryFromUrl : "all";
  
  // Update the URL whenever the category changes
  const handleCategoryChange = (categoryId) => {
   

    const newParams = new URLSearchParams(searchParams);

    if (categoryId === "all") {
      newParams.delete("category");
    } else {
      newParams.set("category", categoryId);
    }

    setSearchParams(newParams);
  };

  // Search, filter, and sort courses
  const filteredCourses = useMemo(() => {
    let result = [...courses];

    // Search by course name
    if (searchTerm.trim()) {
      result = result.filter((course) =>
        course.title.toLowerCase().includes(searchTerm.trim().toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      result = result.filter(
        (course) => course.categoryId === selectedCategory
      );
    }

    // Sort results
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;

      case "rating-desc":
        result.sort((a, b) => b.rating - a.rating);
        break;

      case "rating-asc":
        result.sort((a, b) => a.rating - b.rating);
        break;

      default:
        break;
    }

    return result;
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <main className="courses-page">
      <section className="courses-header">
        <span className="courses-eyebrow">EXPLORE YOUR POTENTIAL</span>

        <h1>Discover Your Next Course</h1>

        <p>
          Explore expert-led courses, develop valuable skills,
          and take the next step in your learning journey.
        </p>
      </section>

      <section className="courses-container">
        <CourseFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />

        <div className="courses-toolbar">
          <div className="courses-results">
            <h2>Explore All Courses</h2>
            <span>{filteredCourses.length} courses found</span>
          </div>

          <CourseSort
            sortBy={sortBy}
            onSortChange={setSortBy}
          />
        </div>

        <CourseGrid courses={filteredCourses} />
      </section>
    </main>
  );
}

export default Courses;
