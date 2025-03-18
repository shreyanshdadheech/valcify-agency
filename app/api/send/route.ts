import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, message, budget, services } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Store lead in a database (e.g., Supabase, Firebase, PostgreSQL)
    // Example: await saveLeadToDatabase({ name, email, message, budget, services });

    // Sending email notification
    const data = await resend.emails.send({
      from: "Valcify <leads@valcify.com>",
      to: ["contact.valcify@gmail.com"], // Replace with your email
      subject: `🔥 New Lead: ${name} - ${budget ? `$${budget}` : "No Budget Provided"}`,
      html: `
        <h2>New Lead Received</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Budget:</strong> ${budget ? `$${budget}` : "Not Provided"}</p>
        <p><strong>Services Interested In:</strong> ${services?.length ? services.join(", ") : "Not Specified"}</p>
        <p><strong>Message:</strong> ${message}</p>
        <br>
        <p><i>Respond quickly to close the deal!</i></p>
      `,
    });

    return NextResponse.json({ success: true, message: "Lead captured successfully!", data });
  } catch (error) {
    console.error("Lead capture error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
