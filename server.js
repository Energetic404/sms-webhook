const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

const DISCORD_WEBHOOK = "https://discord.com/api/webhooks/1498683681240514631/BDkX8AI3dQDz-iqCY6kcBcb9WaV-pCCkUVCo9ENxhoBPlG9dv6IOt695rPkaR43FScql";

app.get("/", (req, res) => {
    res.send("Webhook Running");
});

app.post("/", async (req, res) => {
    try {
        console.log("Received:", req.body);

        const data = req.body.data || {};

        const from = data.from || "Unknown";
        const to = data.to || "Unknown";
        const body = data.body || "No Message";
        const time = data.timestamp || new Date().toISOString();

        await axios.post(DISCORD_WEBHOOK, {
            content:
`📩 **New SMS Received**

📞 **From:** ${from}
📲 **To:** ${to}
🕒 **Time:** ${time}

💬 **Message:**
${body}`
        });

        res.status(200).send("OK");
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).send("Error");
    }
});

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});