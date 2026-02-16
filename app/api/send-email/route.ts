import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || !message.trim()) {
      return new Response(
        JSON.stringify({ error: "Message is required" }),
        { status: 400 }
      );
    }

    // Create a transporter using Gmail
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_EMAIL,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Send email
    await transporter.sendMail({
      from: process.env.GMAIL_EMAIL,
      to: process.env.GMAIL_EMAIL, // Send to your own email
      subject: "💌 Valentine's Day Message",
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #fce7f3; padding: 20px; border-radius: 10px;">
          <h2 style="color: #be185d;">💖 You Got a Sweet Message! 💖</h2>
          <p style="font-size: 16px; color: #333; line-height: 1.6;">
            ${message.replace(/\n/g, "<br />")}
          </p>
          <p style="color: #666; margin-top: 20px; font-size: 14px;">
            Sent with love 💕
          </p>
        </div>
      `,
    });

    return new Response(
      JSON.stringify({ success: true, message: "Email sent successfully!" }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Email sending error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to send email" }),
      { status: 500 }
    );
  }
}

// api routes