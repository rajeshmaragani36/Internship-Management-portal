import Navbar from "../components/Navbar";

function Documentation() {
  return (
    <div>
      <Navbar />

      <h2 style={{ textAlign: "center" }}>
        Internship Management Portal Documentation
      </h2>

      <iframe
        src="/Internship_Management_Portal.pdf"
        width="100%"
        height="800"
        title="Documentation"
        style={{
          border: "none",
          marginTop: "20px",
        }}
      />
    </div>
  );
}

export default Documentation;