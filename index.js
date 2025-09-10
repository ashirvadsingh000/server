import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import nodemailer from "nodemailer"

dotenv.config()
const app = express()

app.use(cors()) // allow frontend to call
app.use(express.json()) // parse JSON bodies

// POST /send-email
app.post("/send-email", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, error: "All fields are required" })
    }

    // transporter with Gmail (App Password or OAuth2 if you setup Google App)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS, // app password from Google
      },
    })

    await transporter.sendMail({
      from: `"${name}" <${email}>`,
      to: process.env.RECEIVER_EMAIL, // where you want to get mails
      subject: subject,
      text: message,
    })

    res.json({ success: true, message: "Email sent successfully!" })
  } catch (err) {
    console.error("Email error:", err)
    res.status(500).json({ success: false, error: "Failed to send email" })
  }
})

// start server
const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
