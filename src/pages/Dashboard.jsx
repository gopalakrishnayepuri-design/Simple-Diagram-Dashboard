import React, { useEffect, useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { getComponents } from "../services/api";

function Dashboard() {

  const [image, setImage] = useState(null);
  const [components, setComponents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getComponents().then(setComponents);
  }, []);

  return (
    <div style={{ padding: "20px" }}>

      <h2>Diagram Dashboard</h2>

      <UploadBox setImage={setImage} />

      <div style={{ display: "flex", gap: "20px" }}>

        <div style={{ flex: 1 }}>
          <DiagramViewer image={image} selected={selected} />
        </div>

        <ComponentList
          components={components}
          selected={selected}
          setSelected={setSelected}
        />

      </div>

    </div>
  );
}

export default Dashboard;