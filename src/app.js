const express = require("express");
const cors = require("cors");

const projectRoutes = require("./routes/project.routes");
const collaboratorRoutes = require("./routes/collaborator.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "micro-gestor-recursos" });
});

app.use("/api/projects", projectRoutes);
app.use("/api/collaborators", collaboratorRoutes);

app.use(errorHandler);

module.exports = app;
