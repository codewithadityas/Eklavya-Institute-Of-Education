import CourseCard from "./CourseCard";
import "./Course.css"
function Courses() {
    const courses = [
        {
          id: "1",
          title: "SSC CGL Complete Foundation",
          description: "Quantitative Aptitude, Reasoning, English & GK for SSC CGL",
          isPaid: true,
          price: 2499
        },
        {
          id: "2",
          title: "SSC CHSL Crash Course",
          description: "Fast-track preparation for SSC CHSL Tier I",
          isPaid: false
        },
        {
          id: "3",
          title: "SSC GD Constable Preparation",
          description: "Complete syllabus coverage with practice tests",
          isPaid: true,
          price: 1499
        },
        {
          id: "4",
          title: "SSC Group D Full Course",
          description: "Maths, Reasoning, General Science & Current Affairs",
          isPaid: true,
          price: 1299
        },
        {
          id: "5",
          title: "Indian Railway Group D",
          description: "RRB Group D exam preparation with mock tests",
          isPaid: false
        },
        {
          id: "6",
          title: "Banking Awareness for Govt Exams",
          description: "Static GK & Banking awareness for all competitive exams",
          isPaid: true,
          price: 999
        },
        {
          id: "7",
          title: "General Science for SSC & Railways",
          description: "Physics, Chemistry & Biology explained simply",
          isPaid: false
        },
        {
          id: "8",
          title: "Current Affairs 2024–2025",
          description: "Monthly current affairs for SSC, Banking & Railways",
          isPaid: true,
          price: 799
        },
        {
          id: "9",
          title: "SSC CPO (SI) Preparation",
          description: "Paper I syllabus with previous year questions",
          isPaid: true,
          price: 1799
        },
        {
          id: "10",
          title: "UPSC & State PSC Basics",
          description: "Polity, History, Geography foundation course",
          isPaid: false
        },
        {
          id: "11",
          title: "Quantitative Aptitude Mastery",
          description: "High-scoring maths topics for SSC & Banking exams",
          isPaid: true,
          price: 1599
        },
        {
          id: "12",
          title: "English Grammar for Govt Jobs",
          description: "Grammar rules, vocabulary & practice sets",
          isPaid: false
        }
      ];
      

  return (
    <div className="course-grid">
    {courses.map(course => (
      <CourseCard key={course.id} {...course} />
    ))}
  </div>
  
  );
}

export default Courses;
