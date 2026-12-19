
import { ArrowDownUp } from "lucide-react";
import "./CourseSort.css";

function CourseSort({ sortBy, onSortChange }) {
  return (
    <div className="course-sort">
      <ArrowDownUp size={18} />

      <label htmlFor="course-sort-select">Sort by:</label>

      <select
        id="course-sort-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="default">Recommended</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: Highest First</option>
        <option value="rating-asc">Rating: Lowest First</option>
      </select>
    </div>
  );
}

export default CourseSort;
