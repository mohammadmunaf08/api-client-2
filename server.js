const mongoose = require('mongoose')
const express = require('express');
const app = express();

app.use(express.json());

const PORT = 3006;

const routes = require('./routes/patientRoutes');

app.use('/api', routes);


mongoose
  .connect("mongodb://localhost:27017/hospitalDb")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});