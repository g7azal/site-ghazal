import { Router, Request, Response } from "express";
import { db } from "../db.js";
import { verifyAdminToken, AuthenticatedRequest } from "../middleware/auth.js";
import nodemailer from "nodemailer";

const router = Router();

// GET /api/contact-info (Public) - fetch social media and contact links
router.get("/info", async (req: Request, res: Response) => {
  try {
    const item = await db.ContactInfo.get();
    res.json(item);
  } catch (err: any) {
    res.status(500).json({ error: "Failed to fetch contact details" });
  }
});

// PUT /api/contact-info (Admin Only) - edit contact details
router.put(
  "/info",
  verifyAdminToken as any,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { whatsapp, instagram, facebook, email } = req.body;
      const updated = await db.ContactInfo.update({
        whatsapp,
        instagram,
        facebook,
        email,
      });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to update contact details" });
    }
  }
);

// POST /api/contact/send (Public) - client submits contact form
router.post("/send", async (req: Request, res: Response) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    res.status(400).json({ error: "Name, email, and message are all required" });
    return;
  }

  try {
    // 1. Save contact message to persistent database representation
    const savedMessage = await db.Message.create({
      name,
      email,
      message,
    });

    // 2. Draft and trigger Nodemailer email transmission
    const EMAIL_USER = process.env.EMAIL_USER;
    const EMAIL_PASS = process.env.EMAIL_PASS;
    const targetRecipient = "mo7amedg7azal@gmail.com";

    let emailSentSuccessfully = false;

    if (EMAIL_USER && EMAIL_PASS) {
      try {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: EMAIL_USER,
            pass: EMAIL_PASS,
          },
        });

        const mailOptions = {
          from: `"Ghazal Works Studio" <${EMAIL_USER}>`,
          to: targetRecipient,
          subject: `✨ New Inquiry from ${name} | Ghazal Works Studio`,
          text: `You have received a new contact submission from your studio website:\n\n` +
                `Name: ${name}\n` +
                `Email: ${email}\n\n` +
                `Inquiry Message:\n${message}\n\n` +
                `Please log into your Admin Dashboard at the app to view and manage this message.`,
          html: `
            <div style="font-family: sans-serif; padding: 24px; color: #111; border: 1px solid rgba(0,102,255,0.1); border-radius: 8px;">
              <h2 style="color: #0066FF; margin-top: 0;">✨ New Studio Inquiry Received</h2>
              <p>You have received a brand new client contact card from <strong>Ghazal Works Studio</strong>:</p>
              <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 20px 0;">
              <p><strong>Sender Name:</strong> ${name}</p>
              <p><strong>Sender Email:</strong> <a href="mailto:${email}" style="color: #0066FF;">${email}</a></p>
              <p><strong>Submitted Message:</strong></p>
              <blockquote style="background-color: #f9f9f9; padding: 16px; border-left: 4px solid #0066FF; margin: 16px 0;">
                ${message.replace(/\n/g, "<br>")}
              </blockquote>
              <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 20px 0;">
              <p style="font-size: 12px; color: #666;">This is an automated notification. Log in to the Admin Dashboard to read, delete, or mark inquiries.</p>
            </div>
          `,
        };

        await transporter.sendMail(mailOptions);
        emailSentSuccessfully = true;
        console.log(`Successfully dispatched email alert for ${name} to ${targetRecipient}`);
      } catch (err) {
        console.error("Nodemailer transport failed (Check credentials inside SMTP server configurations):", err);
      }
    } else {
      console.log(
        `Nodemailer variables missing. (Skipped mail dispatch. Recorded inquiry successfully into Inbox database store).\n` +
        `Details recorded: Name: '${name}', Email: '${email}', Message: '${message}'`
      );
    }

    res.status(200).json({
      success: true,
      message: "Your inquiry has been successfully sent to Ghazal Works Studio!",
      data: savedMessage,
      emailSent: emailSentSuccessfully,
    });
  } catch (err: any) {
    console.error("Critical failure during message submission processing:", err);
    res.status(500).json({ error: "Failed to process and record contact formulation" });
  }
});

export default router;
