const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();

// Configure email transport
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify email configuration
(async () => {
  try {
    await transporter.verify();
    console.log('Server is ready to take our messages');
  } catch (error) {
    console.error('Error verifying email configuration:', error);
  }
})();

router.post("/", async (req, res) => {
  try {
    const { to, summary } = req.body;

    if (!to || !summary) {
      return res.status(400).json({ error: "Recipient emails and summary are required" });
    }

    // Convert string of comma-separated emails to array and trim whitespace
    const recipients = Array.isArray(to) ? to : to.split(',').map(email => email.trim());

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const invalidEmails = recipients.filter(email => !emailRegex.test(email));
    
    if (invalidEmails.length > 0) {
      return res.status(400).json({ 
        error: `Invalid email format: ${invalidEmails.join(', ')}` 
      });
    }

    const mailOptions = {
      from: `"AI Meeting Summarizer" <${process.env.EMAIL_USER}>`,
      to: recipients.join(','),
      subject: "AI Generated Meeting Summary",
      text: summary,
      html: `<div style="font-family: Arial, sans-serif; line-height: 1.6;">
              <h2>Meeting Summary</h2>
              <div style="white-space: pre-wrap;">${summary.replace(/\n/g, '<br>')}</div>
              <hr>
              <p style="color: #666; font-size: 0.9em;">
                This is an automated message. Please do not reply to this email.
              </p>
            </div>`
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Message sent: %s', info.messageId);

    res.json({ 
      success: true,
      message: `Summary sent successfully to ${recipients.length} recipient(s)`,
      messageId: info.messageId
    });
  } catch (err) {
    console.error('Error sending email:', err);
    res.status(500).json({ 
      success: false,
      error: "Failed to send email. Please check server logs for details.",
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
});

module.exports = router;
