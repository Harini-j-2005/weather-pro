import React from "react";
import Lottie from "react-lottie-player";
import rain from "../assets/rain.json";
import snow from "../assets/snow.json";
import sunny from "../assets/sunny.json";

export default function AnimatedBackground({ weather }) {
  let animationData = sunny;

  if (weather.includes("rain") || weather.includes("drizzle")) animationData = rain;
  else if (weather.includes("snow")) animationData = snow;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
      }}
    >
      <Lottie loop animationData={animationData} play style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
