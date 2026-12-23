require("dotenv").config();
const express = require("express");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({
  verify: (req, res, buffer) => {
    req.rawBody = buffer;
  }
}));

function isValidMetaSignature(req) {
  const secret = process.env.APP_SECRET;
  const signature = req.get("x-hub-signature-256");

  // Enforce signature validation when APP_SECRET is configured.
  if (!secret) return true;
  if (!signature || !req.rawBody) return false;

  const expected = "sha256=" + crypto
    .createHmac("sha256", secret)
    .update(req.rawBody)
    .digest("hex");

  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  return actualBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(actualBuffer, expectedBuffer);
}

app.get("/", (req, res) => {
  res.json({
    project: "QUREO AI Agent",
    status: "running",
    version: "1.0.0"
  });
});

app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (
    mode === "subscribe" &&
    token &&
    token === process.env.WEBHOOK_VERIFY_TOKEN
  ) {
    return res.status(200).send(challenge);
  }

  return res.sendStatus(403);
});

app.post("/webhook", (req, res) => {
  if (!isValidMetaSignature(req)) {
    return res.sendStatus(401);
  }

  const body = req.body;
  if (body.object === "whatsapp_business_account") {
    for (const entry of body.entry || []) {
      for (const change of entry.changes || []) {
        const value = change.value || {};
        for (const message of value.messages || []) {
          console.log("Incoming WhatsApp message received:", {
            from: message.from,
            type: message.type
          });
        }
      }
    }
  }

  // Acknowledge the webhook. AI tutoring and message replies are not
  // implemented in this starter version yet.
  return res.sendStatus(200);
});

app.listen(PORT, () => {
  console.log("QUREO AI Agent is running");
  console.log(`Local server: http://localhost:${PORT}`);
  console.log(`Webhook endpoint: http://localhost:${PORT}/webhook`);

  if (!process.env.WHATSAPP_ACCESS_TOKEN || !process.env.PHONE_NUMBER_ID) {
    console.warn(
      "WhatsApp credentials are not configured. Copy .env.example to .env and fill it locally."
    );
  }
});
