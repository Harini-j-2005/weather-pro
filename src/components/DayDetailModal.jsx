import React from "react";
import { Modal, Button } from "react-bootstrap";
import dayjs from "dayjs";
import { WiDaySunny, WiRain, WiCloudy, WiSnow } from "react-icons/wi";

export default function DayDetailModal({ day, onClose }) {
  const { main, weather, wind, dt } = day;

  // Icon based on weather type
  const getIcon = () => {
    const w = weather[0].main.toLowerCase();
    if (w.includes("cloud")) return <WiCloudy size={60} color="#333" />;
    if (w.includes("rain") || w.includes("drizzle")) return <WiRain size={60} color="#1e3c72" />;
    if (w.includes("snow")) return <WiSnow size={60} color="#c0e0f0" />;
    return <WiDaySunny size={60} color="#ffcc00" />;
  };

  return (
    <Modal show={true} onHide={onClose} centered>
      <Modal.Header closeButton style={{ backgroundColor: "#f0f0f0" }}>
        <Modal.Title>
          {dayjs(dt * 1000).format("dddd, MMM D, YYYY")}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body style={{ textAlign: "center" }}>
        {getIcon()}
        <h3 style={{ margin: "0.5rem 0" }}>{Math.round(main.temp)}°C</h3>
        <p style={{ margin: "0.2rem" }}>Min: {Math.round(main.temp_min)}°C | Max: {Math.round(main.temp_max)}°C</p>
        <p style={{ margin: "0.2rem" }}>Humidity: {main.humidity}%</p>
        <p style={{ margin: "0.2rem" }}>Wind Speed: {wind.speed} m/s</p>
        <p style={{ textTransform: "capitalize", margin: "0.2rem" }}>Condition: {weather[0].description}</p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
