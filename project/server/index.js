import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Configure standard SMTP transporter (e.g., Gmail with App Password)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

app.post('/api/book', async (req, res) => {
  const { name, email, phone, design, date, preferences } = req.body;

  try {
    // 1. Notification Email to Business Owners
    await transporter.sendMail({
      from: `"Maryam Henna System" <${process.env.EMAIL_USER}>`,
      to: 'maryamaljun9@gmail.com, patelnadim851@gmail.com',
      subject: `New Appointment Request from ${name}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #4A0E0E;">New Booking Information</h2>
          <p><strong>Customer Name:</strong> ${name}</p>
          <p><strong>Customer Email:</strong> ${email}</p>
          <p><strong>Customer Phone:</strong> ${phone}</p>
          <p><strong>Selected Design:</strong> ${design}</p>
          <p><strong>Requested Date:</strong> ${date}</p>
          <p><strong>Special Preferences:</strong> ${preferences || 'None'}</p>
          <br/>
          <p style="color: #888; font-size: 12px;">Sent from Maryam Henna Automated System</p>
        </div>
      `
    });

    // 2. Confirmation Email to Customer
    await transporter.sendMail({
      from: `"Maryam Henna" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your Maryam Henna Appointment Request',
      html: `
        <div style="font-family: 'Playfair Display', serif; color: #333; max-width: 600px; margin: auto; padding: 40px; border: 1px solid #eee; border-radius: 20px; text-align: center;">
          <div style="margin-bottom: 20px;">
            <h1 style="color: #4A0E0E; margin: 0;">Maryam Henna</h1>
            <p style="letter-spacing: 2px; font-size: 12px; margin: 5px 0 20px;">ARTISTRY & TRADITION</p>
          </div>
          
          <h2 style="color: #4A0E0E;">Hello ${name}!</h2>
          <p>Thank you for choosing Maryam Henna. We've received your appointment request for <strong>${date}</strong>.</p>
          
          <div style="background: #FFF5F1; padding: 20px; border-radius: 15px; margin: 30px 0; text-align: left;">
            <p><strong>Design:</strong> ${design}</p>
            <p><strong>Proposed Date:</strong> ${date}</p>
            <p><strong>Preferences:</strong> ${preferences || 'Standard'}</p>
          </div>
          
          <p>We will review your request and contact you at <strong>${phone}</strong> shortly to finalize the time and details.</p>
          
          <hr style="border: 0; border-top: 1px solid #eee; margin: 30px 0;" />
          
          <p style="font-size: 14px; color: #888;">
            19 Whistler St, Hamilton ON L0R 1P0<br/>
            +1 (905) 920-4479
          </p>
          
          <div style="margin-top: 30px;">
             <p style="font-style: italic; color: #4A0E0E;">"Where every design is a whisper of tradition."</p>
          </div>
        </div>
      `
    });

    res.status(200).json({ success: true, message: 'Emails sent successfully' });
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).json({ success: false, error: 'Failed to send emails' });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Email Backend running on http://localhost:${PORT}`);
});
