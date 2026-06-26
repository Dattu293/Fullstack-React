import "./App.css";
import useTable from "./table";

function App() {
  const { rows = [], cards = [], addRows, addCard } = useTable();

  return (
    <div>
      <div style={{ marginBottom: "16px" }}>
        <button onClick={addRows} style={{ marginRight: "12px" }}>
          Add Row
        </button>
        
      </div>

      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Pin</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.sno}>
              <td>{row.sno}</td>
              <td>{row.name}</td>
              <td>{row.pin}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: "24px" }}>
        <h2>Cards</h2>
        <button onClick={addCard}>Add Card</button>
        <div style={{ display: "flex", gap: "16px" }}>
          {cards.map((card) => (
            <div key={card.id} style={{ border: "1px solid #ccc", padding: "12px", borderRadius: "8px", width: "180px" }}>
              <h3>Card {card.id}</h3>
              <p><strong>Name:</strong> {card.name}</p>
              <p><strong>Pin:</strong> {card.pin}</p>
              <p><strong>Mobile:</strong> {card.mobile}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;