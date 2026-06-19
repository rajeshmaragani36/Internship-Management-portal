import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";
import StudentCard from "../components/StudentCard";

function Students() {

  const [students, setStudents] =
    useState([]);

  useEffect(() => {

    axios
      .get(
        "http://localhost:5000/students"
      )
      .then((res) =>
        setStudents(res.data)
      )
      .catch((err) =>
        console.log(err)
      );

  }, []);

  return (
    <div>

      <Navbar />

      <h2>Students List</h2>

      {students.map((student) => (
        <StudentCard
          key={student._id}
          student={student}
        />
      ))}

    </div>
  );
}

export default Students;