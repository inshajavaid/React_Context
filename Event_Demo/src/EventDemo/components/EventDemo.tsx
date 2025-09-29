import React from "react";

function EventDemo() {
  // Outer div click handler
  const handleOuterClick = () => {
    console.log("Outer div clicked");
  };

  // Inner div click handler
  const handleInnerClick = (e: React.MouseEvent) => {
    console.log("Inner div clicked");
    e.stopPropagation(); // stops event bubbling
  };

  return (
    <div
      onClick={handleOuterClick}
      style={{ padding: "20px", background: "lightblue" }}
    >
      Outer Div
      <div
        onClick={handleInnerClick}
        style={{
          padding: "20px",
          background: "lightgreen",
          marginTop: "10px",
        }}
      >
        Inner Div
      </div>
    </div>
  );
}

export default EventDemo;
