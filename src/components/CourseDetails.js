import { useParams } from "react-router-dom";
import "./CourseDetails.css";

function CourseDetails() {
  const { id } = useParams();

  const courseData = {
    "1": {
      title: "SSC CGL Complete Foundation",
      description:
        "Complete preparation for SSC CGL including Quantitative Aptitude, Reasoning, English and General Awareness.",
      price: "₹2499",
      duration: "6 Months",
      level: "Beginner to Intermediate"
    },
    "2": {
      title: "SSC CHSL Tier-I Crash Course",
      description:
        "Quick revision course with mock tests and previous year questions for SSC CHSL Tier-I.",
      price: "Free",
      duration: "1 Month",
      level: "Beginner"
    },
    "3": {
      title: "SSC GD Constable Preparation",
      description:
        "Focused course for SSC GD Constable covering Maths, Reasoning, GK and General Science.",
      price: "₹1499",
      duration: "3 Months",
      level: "Beginner"
    },
    "4": {
      title: "SSC Group D Full Course",
      description:
        "Complete syllabus coverage for SSC Group D with practice sets and mock tests.",
      price: "₹1299",
      duration: "3 Months",
      level: "Beginner"
    },
    "5": {
      title: "RRB Group D Preparation",
      description:
        "Specially designed course for Railway Group D exams with concept clarity and practice.",
      price: "Free",
      duration: "2 Months",
      level: "Beginner"
    },
    "6": {
      title: "Banking Awareness for Govt Exams",
      description:
        "Covers static GK, banking terminology and current banking awareness for competitive exams.",
      price: "₹999",
      duration: "1.5 Months",
      level: "Intermediate"
    },
    "7": {
      title: "General Science for SSC & Railways",
      description:
        "Physics, Chemistry and Biology explained in simple language for SSC and Railway exams.",
      price: "Free",
      duration: "2 Months",
      level: "Beginner"
    },
    "8": {
      title: "Current Affairs 2024–2025",
      description:
        "Monthly current affairs with quizzes for SSC, Banking, Railways and other govt exams.",
      price: "₹799",
      duration: "12 Months",
      level: "All Levels"
    },
    "9": {
      title: "SSC CPO (SI) Paper-I Preparation",
      description:
        "Complete Paper-I syllabus with previous year questions and mock tests.",
      price: "₹1799",
      duration: "4 Months",
      level: "Intermediate"
    },
    "10": {
      title: "UPSC & State PSC Basics",
      description:
        "Foundation course covering Polity, History, Geography and Economy basics.",
      price: "Free",
      duration: "4 Months",
      level: "Beginner"
    },
    "11": {
      title: "Quantitative Aptitude Mastery",
      description:
        "High-scoring maths topics with shortcuts and practice for SSC & Banking exams.",
      price: "₹1599",
      duration: "3 Months",
      level: "Intermediate"
    },
    "12": {
      title: "English Grammar for Government Exams",
      description:
        "Grammar rules, vocabulary building and practice sets for all govt job exams.",
      price: "Free",
      duration: "2 Months",
      level: "Beginner"
    }
  };
  

  const course = courseData[id];

  if (!course) return <h2>Course not found</h2>;

  return (
    <div className="course-details-container">
      <div className="course-details-card">
        <h1 className="course-title">{course.title}</h1>

        <p className="course-description">{course.description}</p>

        <div className="course-meta">
          <span>⏱ {course.duration}</span>
          <span>🎓 {course.level}</span>
        </div>

        <div className="course-price">
          Price: <strong>{course.price}</strong>
        </div>

        <button className="course-action-btn">
          {course.price === "Free" ? "Enroll Now" : "Buy Now"}
        </button>
      </div>
    </div>
  );
}

export default CourseDetails;
