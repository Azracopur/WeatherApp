const express = require("express");     // Node.js web sunucusu oluşturmak için 
const axios = require("axios");         // API'ye istek atmak için
const cors = require("cors");           // Farklı domainlerden gelen istekler için
const path = require("path");           // Dosya yolu işlemleri
const API_KEY = "your_weatherbit_key";
const app = express();
app.use(cors());

app.get("/forecast/daily", async (req, res) => {
  console.log("İstek geldi:", req.query); 
    const { city } = req.query;

    if (!city) {
        return res.status(400).json({ error: "city gerekli" });
    }

    try {
        const response = await axios.get(
            `https://api.weatherbit.io/v2.0/forecast/daily?city=${encodeURIComponent(city)}&days=7&key=${API_KEY}`
        );
        res.json(response.data); 
    } catch (err) {
        res.status(500).json({ error: "API hatası", details: err.message });
    }
});

app.get("/weather", async (req, res) => {
    const { city } = req.query;

    if (!city || city.trim() === "") {
        return res.status(400).json({ error: "city gerekli" });
    }

    try {
        const response = await axios.get(
            `https://api.weatherbit.io/v2.0/current?city=${encodeURIComponent(city)}&country=TR&key=${API_KEY}`
        );
        res.json(response.data.data[0]); 
    } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    res.status(500).json({
        error: "API hatası",
        details: error.response?.data || error.message
    });
  }
});

app.use(express.static(path.join(__dirname, "frontend")));

app.use( (req, res) => {
    res.sendFile(path.join(__dirname, "frontend/index.html"));
})

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Backend running on http://localhost:${PORT}`));
