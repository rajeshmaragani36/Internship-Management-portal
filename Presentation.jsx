import Navbar from "../components/Navbar";

function Presentation() {
  return (
    <div>
      <Navbar />

      <h2 style={{ textAlign: "center" }}>
        Internship Management Portal Presentation
      </h2>

      <iframe
        src="/Internship Management Portal.pptx.pdf"
        width="100%"
        height="800"
        title="Presentation"
        style={{
          border: "none",
          marginTop: "20px",
        }}
      />
    </div>
  );
}

export default Presentation;