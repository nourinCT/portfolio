const router = require("express").Router();
const nodemailer = require("nodemailer");

/* ✅ PRE-FLIGHT (important for CORS) */
router.options("/contact", (req, res) => {
  res.sendStatus(200);
});

router.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    /* ✅ VALIDATION */
    if (!name || !email || !message) {
      return res.status(400).json({
        msg: "Please fill all the fields",
      });
    }

    /* ✅ TRANSPORTER */
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    /* ✅ MAIL */
    const mailOptions = {
      from: email,
      to: process.env.EMAIL_USER,
      subject: `Message from ${name}`,
      html: `
        <h3>Information</h3>
        <ul>
          <li><strong>Name:</strong> ${name}</li>
          <li><strong>Email:</strong> ${email}</li>
        </ul>
        <h3>Message</h3>
        <p>${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      msg: "Thank you for contacting!",
    });
  } catch (error) {
    console.error("Mail Error:", error);
    return res.status(500).json({
      msg: "Server error. Please try again later.",
    });
  }
});

module.exports = router;