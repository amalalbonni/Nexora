
import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import "./NotFound.css";

function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <span className="not-found-eyebrow">
          PAGE NOT FOUND
        </span>

        <h1>404</h1>

        <h2>Oops! This Page Doesn't Exist.</h2>

        <p>
          The page you're looking for may have been moved,
          deleted, or never existed.
        </p>

        <Link to="/" className="not-found-button">
          <Home size={18} />
          Back to Homepage
          <ArrowLeft size={17} />
        </Link>
      </div>

      <div className="not-found-decoration">
        <span>4</span>
        <span>0</span>
        <span>4</span>
      </div>
    </main>
  );
}

export default NotFound;
