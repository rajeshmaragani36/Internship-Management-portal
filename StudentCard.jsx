function StudentCard({ student }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>{student.email}</p>
      <p>{student.department}</p>
    </div>
  );
}

export default StudentCard;