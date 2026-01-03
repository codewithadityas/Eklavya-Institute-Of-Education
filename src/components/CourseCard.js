import { useNavigate } from "react-router-dom";
import "./CourseCard.css";

function CourseCard({ id, title, description, price, isPaid }) {
  const navigate = useNavigate();

  return (
    <div
      className={`course-card ${isPaid ? "paid" : "free"}`}
      onClick={() => navigate(`/course/${id}`)}
    >
      <div className="course-badge">
        {isPaid ? "PAID COURSE" : "FREE COURSE"}
      </div>

      <h3 className="course-title">{title}</h3>
      <p className="course-desc">{description}</p>

      <div className="course-footer">
        <span className="course-price">
          {isPaid ? `₹${price}` : "Free"}
        </span>
      </div>
    </div>
  );
}

export default CourseCard;
