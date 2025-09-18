// Import dependencies
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;

// Enable CORS for frontend (http://localhost:3000 <-> http://localhost:5500, etc.)
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set up multer for file uploads
const upload = multer({ dest: 'uploads/' });

// POST route to simplify medical report
app.post('/simplify-report', upload.single('reportFile'), (req, res) => {
  let reportText = '';

  // Case 1: If file is uploaded
  if (req.file) {
    const filePath = path.join(__dirname, req.file.path);
    reportText = fs.readFileSync(filePath, 'utf-8');
    fs.unlinkSync(filePath); // delete file after reading
  }

  // Case 2: If text is provided
  if (req.body.text) {
    reportText = req.body.text;
  }

  if (!reportText || reportText.trim() === '') {
    return res.status(400).json({ error: 'No report text provided' });
  }

  // ---- Replace this logic with real AI/medical processing ----
  const explanation = `This is a simplified explanation of your report:\n${reportText}`;
  const recommendations = "Maintain a healthy diet, regular exercise, and follow-up with your doctor.";
  const trendAnalysis = "No significant upward or downward trends detected based on provided data.";
  // -----------------------------------------------------------

  res.json({
    explanation,
    recommendations,
    trendAnalysis
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});
