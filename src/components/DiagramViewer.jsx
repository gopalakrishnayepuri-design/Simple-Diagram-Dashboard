import React from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

function DiagramViewer({ image, selected }) {

  const highlights = {
    Resistor: { x: 120, y: 60, w: 120, h: 40 },
    Capacitor: { x: 240, y: 180, w: 60, h: 80 },
    Diode: { x: 340, y: 170, w: 60, h: 80 },
    Transistor: { x: 270, y: 260, w: 80, h: 80 }
  };

  return (
    <TransformWrapper>
      {({ zoomIn, zoomOut, resetTransform }) => (
        <>
          <div style={{ marginBottom: "10px" }}>
            <button onClick={() => zoomIn()}>Zoom In</button>
            <button onClick={() => zoomOut()}>Zoom Out</button>
            <button onClick={() => resetTransform()}>Reset</button>
          </div>

          <TransformComponent>

            <div style={{ position: "relative", display: "inline-block" }}>

              {image && (
                <img
                  src={image}
                  alt="diagram"
                  style={{ maxWidth: "600px" }}
                />
              )}

              {selected && highlights[selected] && (
                <div
                  style={{
                    position: "absolute",
                    border: "4px solid gold",
                    left: highlights[selected].x,
                    top: highlights[selected].y,
                    width: highlights[selected].w,
                    height: highlights[selected].h,
                    pointerEvents: "none"
                  }}
                />
              )}

            </div>

          </TransformComponent>
        </>
      )}
    </TransformWrapper>
  );
}

export default DiagramViewer;