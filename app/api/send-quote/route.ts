import { options } from "@/lib/uk-services"
import { Resend } from "resend"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const resendApiKey = process.env.RESEND_API_KEY

  if (!resendApiKey) {
    return NextResponse.json(
      { error: "Missing RESEND_API_KEY in environment." },
      { status: 500 }
    )
  }

  const resend = new Resend(resendApiKey)

  try {
    const formData = await request.json()

    const escapeHtml = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;").replaceAll('"', "&quot;")
    const {
      fullName,
      businessEmail,
      companyName,
      phoneNumber,
      serviceNeeded,
      projectBudget,
      projectDescription,
    } = Object.fromEntries(Object.entries(formData).map(([key, value]) => [key, typeof value === "string" ? value.trim() : ""]))

    // Validate required fields
    if (!fullName || !businessEmail || !companyName || !options.includes(serviceNeeded) || !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(businessEmail) || !projectBudget || !projectDescription) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      )
    }

    // Send email to company
    const notification = await resend.emails.send({
      from: "CYBEXONICS UK <onboarding@resend.dev>",
      to: ["cybexonicsitconsultants@gmail.com"],
      replyTo: businessEmail,
      subject: `New UK Quote Request - ${serviceNeeded}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
          <div style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); padding: 30px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">🇬🇧 New UK Quote Request</h1>
          </div>
          
          <div style="background: #f8f9fa; padding: 30px; border: 1px solid #e0e0e0; border-radius: 0 0 8px 8px;">
            <h2 style="color: #1a1a1a; margin-top: 0;">Request Details</h2>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid #e0e0e0;">
                <td style="padding: 12px 0; font-weight: bold; color: #666; width: 40%;">Full Name:</td>
                <td style="padding: 12px 0; color: #1a1a1a;">${escapeHtml(fullName)}</td>
              </tr>
              <tr style="border-bottom: 1px solid #e0e0e0;">
                <td style="padding: 12px 0; font-weight: bold; color: #666;">Company Name:</td>
                <td style="padding: 12px 0; color: #1a1a1a;">${escapeHtml(companyName)}</td>
              </tr>
              <tr style="border-bottom: 1px solid #e0e0e0;">
                <td style="padding: 12px 0; font-weight: bold; color: #666;">Business Email:</td>
                <td style="padding: 12px 0; color: #1a1a1a;">
                  <a href="mailto:${escapeHtml(businessEmail)}" style="color: #dc2626; text-decoration: none;">${escapeHtml(businessEmail)}</a>
                </td>
              </tr>
              <tr style="border-bottom: 1px solid #e0e0e0;">
                <td style="padding: 12px 0; font-weight: bold; color: #666;">Phone Number:</td>
                <td style="padding: 12px 0; color: #1a1a1a;">
                  <a href="tel:${escapeHtml(phoneNumber || "")}" style="color: #dc2626; text-decoration: none;">${escapeHtml(phoneNumber || "Not supplied")}</a>
                </td>
              </tr>
              <tr style="border-bottom: 1px solid #e0e0e0;">
                <td style="padding: 12px 0; font-weight: bold; color: #666;">Service Needed:</td>
                <td style="padding: 12px 0; color: #1a1a1a;">${serviceNeeded}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: bold; color: #666;">Project Budget:</td>
                <td style="padding: 12px 0; color: #1a1a1a;">${escapeHtml(projectBudget)}</td>
              </tr>
            </table>

            <h3 style="color: #1a1a1a; margin-top: 24px; margin-bottom: 12px;">Project Description:</h3>
            <div style="background: white; padding: 16px; border-radius: 4px; border-left: 4px solid #dc2626; line-height: 1.6; color: #1a1a1a; white-space: pre-wrap; word-wrap: break-word;">
              ${escapeHtml(projectDescription)}
            </div>


          </div>

          <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #e0e0e0; text-align: center; font-size: 12px; color: #999;">
            <p style="margin: 0;">This quote request was submitted via the CYBEXONICS UK Services page.</p>

          </div>
        </div>
      `,
    })

    if (notification.error) {
      throw new Error(notification.error.message)
    }

    // Optional: Send confirmation email to the user
    await resend.emails.send({
      from: "CYBEXONICS UK <onboarding@resend.dev>",
      to: [businessEmail],
      subject: "We've Received Your Quote Request - CYBEXONICS",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
          <div style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); padding: 30px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">✓ Quote Request Received</h1>
          </div>
          
          <div style="background: #f8f9fa; padding: 30px; border: 1px solid #e0e0e0; border-radius: 0 0 8px 8px;">
            <p style="font-size: 16px; color: #1a1a1a; line-height: 1.6;">
              Hi ${escapeHtml(fullName)},
            </p>
            
            <p style="font-size: 16px; color: #1a1a1a; line-height: 1.6;">
              Thank you for getting in touch with CYBEXONICS! We've received your quote request for ${serviceNeeded}.
            </p>

            <div style="background: white; padding: 20px; border-radius: 4px; border-left: 4px solid #dc2626; margin: 24px 0;">
              <h3 style="color: #1a1a1a; margin-top: 0;">What happens next?</h3>
              <ul style="color: #1a1a1a; line-height: 1.8; margin: 0; padding-left: 20px;">
                <li>We'll review your outline and discuss any missing details</li>
                <li>Our team will prepare a custom quote for you</li>

              </ul>
            </div>

            <p style="font-size: 16px; color: #1a1a1a; line-height: 1.6;">
              If you have any urgent questions in the meantime, feel free to contact us directly at:
            </p>

            <p style="text-align: center; margin: 24px 0;">
              <a href="mailto:cybexonicsitconsultants@gmail.com" style="color: #dc2626; text-decoration: none; font-weight: bold; font-size: 16px;">cybexonicsitconsultants@gmail.com</a>
            </p>

            <p style="font-size: 16px; color: #1a1a1a; line-height: 1.6;">
              We look forward to working with you!
            </p>

            <p style="margin-top: 30px; color: #666;">
              Best regards,<br/>
              <strong>The CYBEXONICS Team</strong><br/>

            </p>
          </div>

          <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #e0e0e0; text-align: center; font-size: 12px; color: #999;">
            <p style="margin: 0;">CYBEXONICS IT Consultants</p>
          </div>
        </div>
      `,
    }).catch(() => console.error("UK acknowledgement failed"))

    return NextResponse.json(
      { success: true, message: "Quote request submitted successfully!" },
      { status: 200 }
    )
  } catch {
    console.error("UK quote delivery failed")

    return NextResponse.json(
      { message: "Failed to submit quote request." },
      { status: 500 }
    )
  }
}
