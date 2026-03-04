const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Health Check
app.get('/health', (req, res) => {
  res.json({
    status: "success",
    service: "reboot-api",
  });
});

// Reboot Endpoint (SMALL + CLEAN)
app.post('/reboot', (req, res) => {
  res.status(200).json({
    status: "success",
    service: "reboot initiated"
  });
});

app.listen(PORT, () => {
  console.log(`Dummy Reboot API running on http://localhost:${PORT}`);
});