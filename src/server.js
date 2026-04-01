import "dotenv/config";
import express from "express";
import noteRoutes from "./modules/noteRoutes.js"
const app = express();
const PORT = 5000;
app.use(express.json());
app.use("/note", noteRoutes);
 
app.listen(PORT, (req, res) => {
  console.log(`server is live at ${PORT}`);
});
