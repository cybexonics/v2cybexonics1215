import { NextResponse } from "next/server"
import { Resend } from "resend"

const RESEND_API_KEY = process.env.RESEND_API_KEY

function escapeHtml(value: unknown): string {
  const str = typeof value === "string" ? value : value == null ? "" : String(value)
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/\n/g, "<br />")
}

export async function POST(request: Request) {
  if (!RESEND_API_KEY) {
    return NextResponse.json(
      { success: false, error: "Missing RESEND_API_KEY in environment." },
      { status: 500 }
    )
  }

  const resend = new Resend(RESEND_API_KEY)

  try {
    const body = await request.json()

    const name = typeof body.name === "string" ? body.name.trim() : ""
    const email = typeof body.email === "string" ? body.email.trim() : ""
    const phone = typeof body.phone === "string" ? body.phone.trim() : ""
    const business = typeof body.business === "string" ? body.business.trim() : ""
    const selectedPlan =
      typeof body.selectedPlan === "string" ? body.selectedPlan.trim() : ""
    const subject = typeof body.subject === "string" ? body.subject.trim() : ""
    const projectBrief =
      typeof body.projectBrief === "string"
        ? body.projectBrief.trim()
        : typeof body.message === "string"
          ? body.message.trim()
          : ""
    const budget = typeof body.budget === "string" ? body.budget.trim() : ""
    const source = typeof body.source === "string" ? body.source.trim() : ""

    if (!name || !email || !projectBrief) {
      return NextResponse.json(
        { success: false, error: "Name, email, and project details are required." },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      )
    }

    const planDisplay = selectedPlan || "General Enquiry"

    const tableRows: Array<[string, string]> = [
      ["Full Name", name],
      ["Email Address", email],
      ["Phone", phone || "Not provided"],
      ...(business ? ([["Company / Business", business]] as Array<[string, string]>) : []),
      ["Selected Package", planDisplay],
      ...(subject ? ([["Subject", subject]] as Array<[string, string]>) : []),
      ...(budget ? ([["Budget Range", budget]] as Array<[string, string]>) : []),
      ...(source ? ([["Heard About Us", source]] as Array<[string, string]>) : []),
      ["Project Details", projectBrief],
    ]

    const notificationHtml = `
      <html>
        <body style="margin:0;padding:0;font-family:Inter,system-ui,sans-serif;background:#0f172a;color:#e2e8f0;">
          <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
            <tr>
              <td align="center" style="padding:32px 16px;">
                <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:680px;border-radius:24px;overflow:hidden;background:#0f172a;border:1px solid rgba(255,255,255,0.08);">
                  <tr>
                    <td style="padding:28px 32px;background:#111827;">
                      <h1 style="margin:0;color:#ffffff;font-size:26px;line-height:1.2;">New Cybexonics Enquiry</h1>
                      <p style="margin:8px 0 0;color:#cbd5e1;font-size:15px;line-height:1.6;">Enquiry received for: ${escapeHtml(planDisplay)}</p>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:24px 32px;background:#0f172a;">
                      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:collapse;">
                        ${tableRows
                          .map(
                            ([label, value]) => `
                              <tr>
                                <td style="padding:12px 0;font-size:14px;font-weight:700;color:#f8fafc;width:180px;vertical-align:top;">${escapeHtml(label)}</td>
                                <td style="padding:12px 0;font-size:14px;color:#e2e8f0;">${escapeHtml(value)}</td>
                              </tr>`
                          )
                          .join("")}
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:24px 32px;background:#111827;text-align:center;">
                      <p style="margin:0;color:#94a3b8;font-size:13px;line-height:1.7;">Cybexonics IT Consultants Pvt. Ltd.</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `

    const confirmationHtml = `
      <html>
        <body style="margin:0;padding:0;font-family:Inter,system-ui,sans-serif;background:#0f172a;color:#e2e8f0;">
          <table width="100%" cellpadding="0" cellspacing="0" role="presentation">
            <tr>
              <td align="center" style="padding:32px 16px;">
                <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="max-width:680px;border-radius:24px;overflow:hidden;background:#0f172a;border:1px solid rgba(255,255,255,0.08);">
                  <tr>
                    <td style="padding:28px 32px;background:#111827;">
                      <h1 style="margin:0;color:#ffffff;font-size:26px;line-height:1.2;">Thanks for reaching out</h1>
                      <p style="margin:8px 0 0;color:#cbd5e1;font-size:15px;line-height:1.6;">We’ve received your enquiry and our team will contact you shortly.</p>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:24px 32px;background:#0f172a;">
                      <p style="margin:0 0 16px;color:#e2e8f0;font-size:15px;line-height:1.8;">Here’s a summary of your submission:</p>
                      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="border-collapse:collapse;">
                        <tr>
                          <td style="padding:10px 0;font-size:14px;font-weight:700;color:#f8fafc;width:180px;vertical-align:top;">Selected Package</td>
                          <td style="padding:10px 0;font-size:14px;color:#e2e8f0;">${escapeHtml(planDisplay)}</td>
                        </tr>
                        ${
                          budget
                            ? `<tr>
                                <td style="padding:10px 0;font-size:14px;font-weight:700;color:#f8fafc;vertical-align:top;">Budget Range</td>
                                <td style="padding:10px 0;font-size:14px;color:#e2e8f0;">${escapeHtml(budget)}</td>
                              </tr>`
                            : ""
                        }
                        <tr>
                          <td style="padding:10px 0;font-size:14px;font-weight:700;color:#f8fafc;vertical-align:top;">Project Details</td>
                          <td style="padding:10px 0;font-size:14px;color:#e2e8f0;">${escapeHtml(projectBrief)}</td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td style="padding:24px 32px;background:#111827;text-align:center;">
                      <p style="margin:0;color:#94a3b8;font-size:13px;line-height:1.7;">Cybexonics IT Consultants Pvt. Ltd. — Baramati, Pune</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `

    const notification = await resend.emails.send({
      from: "CybeXonics <onboarding@resend.dev>",
      to: ["cybexonicsitconsultants@gmail.com"],
      replyTo: email,
      subject: subject
        ? `New enquiry: ${subject}`
        : `New enquiry: ${planDisplay}`,
      html: notificationHtml,
    })

    if (notification.error) {
      throw new Error(notification.error.message)
    }

    await resend.emails.send({
      from: "CybeXonics <onboarding@resend.dev>",
      to: [email],
      subject: "Thanks for reaching out — Cybexonics will contact you shortly",
      html: confirmationHtml,
    })

    return NextResponse.json(
      { success: true, message: "Inquiry submitted successfully." },
      { status: 200 }
    )
  } catch (error: unknown) {
    console.error("Error sending contact email:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Unable to send your request right now. Please try again later.",
      },
      { status: 500 }
    )
  }
}
