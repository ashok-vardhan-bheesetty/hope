const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const client = require("twilio")(
  "ACaeab8d86c2f1bf7d90f11b9db68042e3",
  "512016dcfcc85e36de96c2d2557831b3"
);

app.post("/send-otp", async (req, res) => {
  const phone = req.body.phone;
  const otp = Math.floor(100000 + Math.random() * 900000);

  try {
  await client.messages.create({
    body: `Your OTP is ${otp}`,
    from: "+1XXXXXXXXXX",  // Twilio number
    to: phone
  });
  res.json({ success: true, otp });
} catch (err) {
  console.error("Twilio error:", err.message);
  res.status(500).json({ success: false });
}

});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});




