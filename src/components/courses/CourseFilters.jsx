
import { Search, SlidersHorizontal } from "lucide-react";
import categories from "../../data/categories";
import "./CourseFilters.css";

function CourseFilters({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <div className="course-filters">
      <div className="course-search">
        <Search size={20} />
        <input
          type="text"
          placeholder="Search courses by name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="course-category-filter">
        <SlidersHorizontal size={19} />

        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          aria-label="Filter courses by category"
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default CourseFilters;
