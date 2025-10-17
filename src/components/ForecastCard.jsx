import React from "react";
import { Card } from "@mui/material";
import { WiDaySunny, WiRain, WiCloudy, WiSnow } from "react-icons/wi";
import dayjs from "dayjs";

export default function ForecastCard({ data, onClick }) {
  const { main, weather, dt } = data;

  const getIcon = () => {
    const w = weather[0].main.toLowerCase();
    if (w.includes("cloud")) return <WiCloudy size={40} color="#fff" />;
    if (w.includes("rain") || w.includes("drizzle")) return <WiRain size={40} color="#fff" />;
    if (w.includes("snow")) return <WiSnow size={40} color="#fff" />;
    return <WiDaySunny size={40} color="#ffcc00" />;
  };

  return (
    <Card
      onClick={onClick}
      style={{
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(8px)",
        borderRadius: "15px",
        color: "#f0f0f0",
        padding: "0.8rem",
        textAlign: "center",
        boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
        cursor: "pointer",
      }}
    >
      <p style={{ margin: "0.2rem", fontWeight: 500 }}>
        {dayjs(dt * 1000).format("ddd, D")}
      </p>
      {getIcon()}
      <p style={{ margin: "0.2rem" }}>{Math.round(main.temp)}°C</p>
    </Card>
  );
}
