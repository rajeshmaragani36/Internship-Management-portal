import { useState } from "react";
import axios from "axios";

import Navbar from "../components/Navbar";

function AddStudent() {

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const saveStudent = async () => {

    try {

      await axios.post(
        "http://localhost:5000/students",
        {
          name,
          email,
          department
        }
      );

      alert("Student Added");

      setName("");
      setEmail("");
      setDepartment("");

    } catch (error) {

      alert("Error");

    }
  };

  return (
    <div>

      <Navbar />

      <h2>Add Student</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br />
      <br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <br />
      <br />

      <input
        placeholder="Department"
        value={department}
        onChange={(e) =>
          setDepartment(e.target.value)
        }
      />

      <br />
      <br />

      <button onClick={saveStudent}>
        Save Student
      </button>

    </div>
  );
}

export default AddStudent;