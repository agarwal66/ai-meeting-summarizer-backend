const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const summarizeRoute = require("./routes/summarize");
const sendEmailRoute = require("./routes/sendEmail");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api/summarize", summarizeRoute);
app.use("/api/send-email", sendEmailRoute);

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
