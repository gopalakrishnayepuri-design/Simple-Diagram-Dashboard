import React from "react";

function ComponentList({ components, selected, setSelected }) {

  return (
    <div style={{
      width: "250px",
      borderLeft: "1px solid #ddd",
      padding: "10px"
    }}>

      <h3>Components</h3>

      {components.map((comp) => (
        <div
          key={comp.id}
          onClick={() => setSelected(comp.name)}
          style={{
            padding: "8px",
            marginBottom: "5px",
            cursor: "pointer",
            background: selected === comp.name ? "#c7d7eb" : "transparent"
          }}
        >
          {comp.name}
        </div>
      ))}

    </div>
  );
}

export default ComponentList;