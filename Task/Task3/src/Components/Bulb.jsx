import { useState } from "react";
import { motion } from "framer-motion";

function Bulb() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: isOn ? "#1a1a1a" : "#000",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        transition: "0.5s ease",
      }}
    >
      <h1 style={{ color: "white", marginBottom: "20px" }}>
        Bulb Switch
      </h1>

      <motion.img
        src={isOn ? "/bulb-off.png" : "/bulb-on.png"}
        alt="bulb"
        width={200}
        animate={{
          scale: isOn ? 1.1 : 1,
          filter: isOn
            ? "drop-shadow(0px 0px 40px yellow)"
            : "drop-shadow(0px 0px 0px transparent)",
        }}
        transition={{ duration: 0.4 }}
      />

      <button
        onClick={() => setIsOn(prev => !prev)}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          backgroundColor: isOn ? "red" : "green",
          color: "white",
          border: "none",
          borderRadius: "6px",
        }}
      >
        {isOn ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
}

export default Bulb;
