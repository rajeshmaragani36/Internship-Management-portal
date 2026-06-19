import Navbar from "../components/Navbar";

function Screenshots() {
  return (
    <div>
      <Navbar />

      <h2 style={{ textAlign: "center" }}>
        Project Screenshots
      </h2>

      <iframe
        src="/screenshots.pdf"
        width="100%"
        height="800"
        title="Screenshots"
        style={{
          border: "none",
          marginTop: "20px",
        }}
      />
    </div>
  );
}

export default Screenshots;