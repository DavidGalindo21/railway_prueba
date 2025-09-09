import express from "express";
import dotenv from "dotenv";
import pool from "./db.js";

dotenv.config();
const app = express();
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("API funcionando en Railway 🚀");
});

// Ruta para obtener usuarios
app.get("/users", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM users");
    res.json(rows);
  } catch (error) {
    console.error("Error al consultar usuarios:", error);
    res.status(500).json({ error: "Error en el servidor" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});