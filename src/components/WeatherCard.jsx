import React from "react";
import { Card } from "@mui/material";
import { WiDaySunny, WiRain, WiCloudy, WiSnow } from "react-icons/wi";

export default function WeatherCard({ data }) {
  const { name, main, weather, wind } = data;

  const getIcon = () => {
    const w = weather[0].main.toLowerCase();
    if (w.includes("cloud")) return <WiCloudy size={60} color="#fff" />;
    if (w.includes("rain") || w.includes("drizzle")) return <WiRain size={60} color="#fff" />;
    if (w.includes("snow")) return <WiSnow size={60} color="#fff" />;
    return <WiDaySunny size={60} color="#ffcc00" />;
  };

  return (
    <Card
      style={{
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        borderRadius: "20px",
        color: "#f0f0f0",
        padding: "1.5rem",
        textAlign: "center",
        boxShadow: "0 8px 32px 0 rgba(0,0,0,0.25)",
      }}
    >
      <h2 style={{ fontWeight: 600 }}>{name}</h2>
      {getIcon()}
      <h3 style={{ fontSize: "2rem", margin: "0.5rem 0" }}>{Math.round(main.temp)}°C</h3>
      <p style={{ textTransform: "capitalize" }}>{weather[0].description}</p>
      <p>Humidity: {main.humidity}%</p>
      <p>Wind: {wind.speed} m/s</p>
    </Card>
  );
}
