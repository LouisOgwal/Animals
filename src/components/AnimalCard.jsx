export default function AnimalCard({ animal, onDelete }) {
  const cardStyle = {
    background: "#d3d625ff",
    border: "1px solid #5d20cfff",
    borderRadius: "12px",
    padding: "11px",
    margin: "10px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  };

  const imgStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px",
  };

  const buttonStyle = {
    backgroundColor: "#1690c0ff",
    color: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  };

  return (
    <div style={cardStyle}>
      <h3>{animal.name}</h3>
      <img src={animal.image} alt={animal.name} style={imgStyle} />
      <br />
      <button onClick={() => onDelete(animal.id)} style={buttonStyle}>
        Delete
      </button>
    </div>
  );
}
