import React, { useState } from "react";
import { Form, Button, InputGroup } from "react-bootstrap";

function SearchBar({ fetchWeather }) {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (city.trim() !== "") {
      fetchWeather(city);
      setCity("");
    }
  };

  return (
    <InputGroup className="mb-4">
      <Form.Control
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <Button variant="dark" onClick={handleSearch}>
        Search
      </Button>
    </InputGroup>
  );
}

export default SearchBar;
