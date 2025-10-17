import React, { useState, useEffect } from "react";
import axios from "axios";
import { Container, Row, Col } from "react-bootstrap";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import SearchBar from "./components/SearchBar";
import DayDetailModal from "./components/DayDetailModal";

const API_KEY = "5c944d709f3f2fb903310731ba4cbb48";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [weatherType, setWeatherType] = useState("clear"); // for background color

  const fetchWeather = async (city) => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      setWeatherData(res.data);
      setWeatherType(res.data.weather[0].main.toLowerCase());

      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
      );
      const dailyForecast = forecastRes.data.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );
      setForecastData(dailyForecast);
    } catch {
      alert("City not found!");
      setWeatherData(null);
      setForecastData([]);
    }
  };

  const fetchWeatherByCoords = (lat, lon) => {
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      )
      .then((res) => {
        setWeatherData(res.data);
        setWeatherType(res.data.weather[0].main.toLowerCase());
      });

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      )
      .then((res) => {
        const dailyForecast = res.data.list.filter((item) =>
          item.dt_txt.includes("12:00:00")
        );
        setForecastData(dailyForecast);
      });
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
      });
    }
  }, []);

  // Dynamic background color
  let bgColor = "#2c5364"; // default clear/cloudy
  if (weatherType.includes("rain")) bgColor = "#1e3c72";
  else if (weatherType.includes("snow")) bgColor = "#c0e0f0";

  return (
    <div
      className="min-vh-100 d-flex flex-column align-items-center"
      style={{ background: bgColor, transition: "all 0.5s ease" }}
    >
      <Container className="position-relative py-5">
        <h1 className="text-center text-light mb-4" style={{ fontWeight: 700 }}>
          🌤️ Weather Dashboard
        </h1>

        <SearchBar fetchWeather={fetchWeather} />

        {weatherData && (
          <Row className="justify-content-center my-4">
            <Col md={6}>
              <WeatherCard data={weatherData} />
            </Col>
          </Row>
        )}

        {forecastData.length > 0 && (
          <Row className="mt-4">
            {forecastData.map((day) => (
              <Col key={day.dt} xs={6} sm={4} md={2} className="mb-3">
                <ForecastCard data={day} onClick={() => setSelectedDay(day)} />
              </Col>
            ))}
          </Row>
        )}
      </Container>

      {selectedDay && (
        <DayDetailModal day={selectedDay} onClose={() => setSelectedDay(null)} />
      )}
    </div>
  );
}

export default App;
