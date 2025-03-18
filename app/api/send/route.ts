import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, message, budget, services } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Optional: Save the lead to your database here (e.g., Supabase, Firebase)

    // Prepare email details
    const emailSubject = `🔥 New Lead: ${name} - ${budget ? `$${budget}` : "No Budget Provided"}`;
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; background-color: #f9f9f9; padding: 20px;">
        <h2 style="color: #333;">New Lead Received</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}" style="color: #1a73e8;">${email}</a></p>
        <p><strong>Budget:</strong> ${budget ? `$${budget}` : "Not Provided"}</p>
        <p><strong>Services Interested In:</strong> ${services?.length ? services.join(", ") : "Not Specified"}</p>
        <p><strong>Message:</strong> ${message}</p>
        <br>
        <p style="color: #555;"><i>Respond quickly to close the deal!</i></p>
      </div>
    `;

    // Send email using Resend with CC for internal team
    const data = await resend.emails.send({
      from: "Valcify <leads@valcify.com>",
      to: ["contact.valcify@gmail.com"],
      cc: ["debrajm2204@gmail.com", "shreyanshdadheech@gmail.com"],
      subject: emailSubject,
      html: emailHtml,
    });

    return NextResponse.json({ success: true, message: "Lead captured successfully!", data });
  } catch (error) {
    console.error("Lead capture error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
