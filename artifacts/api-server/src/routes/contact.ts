import { Router } from "express";
const router = Router();

router.post("/contact", async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    const accessKey = process.env.VITE_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      res.status(500).json({ error: "Contact form is not configured." });
      return;
    }

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: accessKey, name, email, phone, message }),
    });

    const result = await response.json() as { success: boolean; message?: string };

    if (result.success) {
      res.json({ success: true });
    } else {
      res.status(400).json({ error: result.message || "Submission failed" });
    }
  } catch {
    res.status(500).json({ error: "Failed to send message. Please try again." });
  }
});

export default router;
