import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

const AYRSHARE_API = "https://api.ayrshare.com/api";
const AUTH_HEADER = {
  Authorization: `Bearer ${process.env.AYR_API_KEY}`,
  "Content-Type": "application/json",
};

app.post("/api/post-text", async (req, res) => {
  try {
    const { text } = req.body;
    const response = await axios.post(
      `${AYRSHARE_API}/post`,
      {
        post: text,
        platforms: ["facebook"],
      },
      { headers: AUTH_HEADER }
    );
    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

app.post("/api/post-image", async (req, res) => {
  try {
    const { caption, imageUrl } = req.body;
    const response = await axios.post(
      `${AYRSHARE_API}/post`,
      {
        post: caption,
        mediaUrls: [imageUrl],
        platforms: ["facebook"],
      },
      { headers: AUTH_HEADER }
    );
    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

app.get("/api/history", async (req, res) => {
  try {
    const response = await axios.get(`${AYRSHARE_API}/history`, {
      headers: AUTH_HEADER,
    });
    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

app.get("/api/analytics/:id", async (req, res) => {
  try {
    const postId = req.params.id;
    const response = await axios.get(`${AYRSHARE_API}/analytics/social`, {
      headers: AUTH_HEADER,
      params: { postId },
    });
    res.json(response.data);
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: err.response?.data || err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
