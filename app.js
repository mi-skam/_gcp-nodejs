const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Node.js on Cloud Run!',
    timestamp: new Date().toISOString(),
    node_version: process.version,
    platform: os.platform(),
    hostname: os.hostname()
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.get('/echo/:text', (req, res) => {
  res.json({
    echoed: req.params.text,
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Node.js version: ${process.version}`);
});