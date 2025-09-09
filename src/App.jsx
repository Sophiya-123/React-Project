import React, { useState } from "react";
import scpData from "./scpdata.json";
import "./index.css";

function App() {
  const [search, setSearch] = useState("");
  const [selectedSCP, setSelectedSCP] = useState(null);

  const filteredSCP = scpData.filter(
    (scp) =>
      scp.title.toLowerCase().includes(search.toLowerCase()) ||
      scp.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <h1 className="title"> SCP Foundation Catalogue</h1>

      <input
        type="text"
        placeholder="Search SCP..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      <div className="scp-container">
        {filteredSCP.map((scp) => (
          <div
            key={scp.id}
            className="scp-card"
            onClick={() => setSelectedSCP(scp)}
          >
            <img src={scp.image} alt={scp.title} className="scp-image" />
            <h2>{scp.title}</h2>
            <h3>Object Class: {scp.object_class}</h3>
            <p>{scp.description.substring(0, 80)}...</p>
          </div>
        ))}
      </div>

      {selectedSCP && (
        <div className="scp-modal" onClick={() => setSelectedSCP(null)}>
          <div
            className="scp-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="close-modal" onClick={() => setSelectedSCP(null)}>
              &times;
            </span>
            <img
              src={selectedSCP.image}
              alt={selectedSCP.title}
              className="scp-image-large"
            />
            <h2>{selectedSCP.title}</h2>
            <h3>Object Class: {selectedSCP.object_class}</h3>
            <p>
              <strong>Description:</strong> {selectedSCP.description}
            </p>
            <p>
              <strong>Containment:</strong>{" "}
              {selectedSCP.special_containment_procedures}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;