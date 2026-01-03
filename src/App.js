import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CourseDetails from "./components/CourseDetails";
import Courses from "./components/Courses";
import Header from "./components/Header";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Courses />} />
        <Route path="/course/:id" element={<CourseDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
