import nodemailer from "nodemailer";

// Configure nodemailer transporter
// In production, use a real email service like SendGrid, AWS SES, or Gmail
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER || "your-email@gmail.com",
    pass: process.env.EMAIL_PASS || "your-app-password",
  },
});

export interface EmailData {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail({ to, subject, html, text }: EmailData) {
  try {
    const info = await transporter.sendMail({
      from: `"Luh Style" <${process.env.EMAIL_USER || "noreply@luhstyle.com"}>`,
      to,
      subject,
      html,
      text: text || subject,
    });

    console.log("Email sent:", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error };
  }
}

export function generateOtpEmail(
  otp: string,
  recipientEmail: string,
): EmailData {
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Verify your email - Luh Style</title>
        <style>
          body {
            font-family: 'Plus Jakarta Sans', Arial, sans-serif;
            background: linear-gradient(135deg, #fbf8f1 0%, #fffdf8 100%);
            margin: 0;
            padding: 0;
            color: #171411;
          }
          .container {
            max-width: 600px;
            margin: 40px auto;
            padding: 20px;
          }
          .card {
            background: white;
            border-radius: 20px;
            padding: 40px;
            box-shadow: 0 10px 40px rgba(212, 165, 116, 0.15);
            border: 1px solid rgba(212, 165, 116, 0.2);
          }
          .logo {
            text-align: center;
            margin-bottom: 30px;
          }
          .logo-icon {
            display: inline-block;
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, #d4a574 0%, #b8912e 100%);
            border-radius: 50%;
            line-height: 60px;
            color: white;
            font-size: 28px;
            font-weight: bold;
            font-family: 'Fraunces', Georgia, serif;
          }
          h1 {
            font-family: 'Fraunces', Georgia, serif;
            color: #171411;
            font-size: 28px;
            margin: 0 0 10px 0;
            text-align: center;
          }
          p {
            color: #4a4540;
            line-height: 1.6;
            margin: 0 0 20px 0;
          }
          .otp-box {
            background: linear-gradient(135deg, #fbf8f1 0%, #fffdf8 100%);
            border: 2px dashed #d4a574;
            border-radius: 12px;
            padding: 20px;
            text-align: center;
            margin: 30px 0;
          }
          .otp-code {
            font-size: 32px;
            font-weight: bold;
            color: #d4a574;
            letter-spacing: 8px;
            font-family: 'Plus Jakarta Sans', monospace;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid rgba(23, 20, 17, 0.08);
            color: #4a4540;
            font-size: 12px;
          }
          .warning {
            background: #fef3c7;
            border-left: 4px solid #f59e0b;
            padding: 12px 16px;
            border-radius: 8px;
            margin: 20px 0;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="card">
            <div class="logo">
              <div class="logo-icon">L</div>
              <h1>Luh Style</h1>
            </div>
            
            <h2 style="text-align: center; margin-bottom: 20px;">Verify Your Email</h2>
            
            <p>Hi there,</p>
            <p>You're almost ready to explore the world of curated fashion. Use the verification code below to complete your signup:</p>
            
            <div class="otp-box">
              <div class="otp-code">${otp}</div>
            </div>
            
            <p style="text-align: center; font-size: 14px; color: #4a4540;">
              This code will expire in <strong>10 minutes</strong>
            </p>
            
            <div class="warning">
              <strong>Demo Mode:</strong> This is a demo email. In production, this would be sent to your actual email address.
            </div>
            
            <p>If you didn't request this code, you can safely ignore this email.</p>
            
            <div class="footer">
              <p>© 2024 Luh Style. See. Find. Stitch.</p>
              <p style="margin-top: 10px;">
                <a href="mailto:${process.env.EMAIL_USER || "support@luhstyle.com"}" style="color: #d4a574; text-decoration: none;">
                  Contact Support
                </a>
              </p>
            </div>
          </div>
        </div>
      </body>
    </html>
  `;

  return {
    to: recipientEmail,
    subject: "Verify your email - Luh Style",
    html,
    text: `Your verification code is: ${otp}. This code will expire in 10 minutes.`,
  };
}
