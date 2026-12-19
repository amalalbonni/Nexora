
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Button from "../common/Button";
import categories from "../../data/categories";
import "./CategoryShowcase.css";



function CategoryShowcase() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const ActiveIcon = activeCategory.icon;

  return (
    <section className="category-showcase" id="categories">
      <div className="category-heading">
        <span className="section-eyebrow">EXPLORE YOUR POSSIBILITIES</span>

        <h2>Choose Your Learning Path</h2>

        <p>
          Find the skills that move you forward and explore a world of
          learning opportunities.
        </p>
      </div>

      <div className="category-showcase-layout">
        <div className="category-list">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`category-item ${
                activeCategory.id === category.id ? "active" : ""
              }`}
              onMouseEnter={() => setActiveCategory(category)}
              onFocus={() => setActiveCategory(category)}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory.id === category.id}
            >
              <span className="category-number">{category.number}</span>

              <span className="category-name">{category.title}</span>

              <span className="category-arrow">
                <ArrowUpRight size={19} />
              </span>
            </button>
          ))}
        </div>

        <div className="category-preview" key={activeCategory.id}>
          <img
            className="category-preview-image"
            src={activeCategory.image}
            alt={activeCategory.title}
          />

          <div className="category-preview-overlay" />

          <div className="category-preview-content">
            <div className="category-preview-icon">
              <ActiveIcon size={28} />
            </div>

            <span className="category-preview-number">
              CATEGORY {activeCategory.number}
            </span>

            <h3>{activeCategory.title}</h3>

            <p>{activeCategory.description}</p>
           <Button to={`/courses?category=${activeCategory.id}`} variant="light">
              Explore Courses
           </Button>
            
          </div>
        </div>
      </div>
    </section>
  );
}

export default CategoryShowcase;
