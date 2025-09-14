import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const body = await req.json();
    
    if (!body.email || !body.fullName || !body.amount) {
      return Response.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: body.email,
      subject: `Order Confirmation - ${body.fullName}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <title>Order Confirmation</title>
            <style>
                body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                .header { background-color: #f8f9fa; padding: 20px; text-align: center; }
                .content { padding: 20px; }
                .footer { background-color: #f8f9fa; padding: 20px; text-align: center; font-size: 12px; }
                .amount { font-size: 24px; color: #007bff; font-weight: bold; }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Order Confirmation</h1>
                </div>
                <div class="content">
                    <p>Hello ${body.fullName},</p>
                    <p>Thank you for your purchase! Your order has been confirmed.</p>
                    <p><strong>Order Total: $${body.amount}</strong></p>
                    <p>We will notify you when your order ships.</p>
                </div>
                <div class="footer">
                    <p>If you have any questions, please contact our support team.</p>
                </div>
            </div>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ error: error.message }, { status: 500 });
    }

    console.log("Email sent successfully:", data);
    return Response.json(data);
    
  } catch (error) {
    console.error("Send email error:", error);
    return Response.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}