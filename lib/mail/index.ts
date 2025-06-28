"use server";

import nodemailer from "nodemailer";
import Handlebars from "handlebars";
import { activationTemplate } from "../emailTemplates";
import { revalidatePath } from "next/cache";

interface SendMailProps {
  to: string;
  subject: string;
  body: any;
}

export const sendMail = async ({ to, subject, body }: SendMailProps) => {
  const { SMTP_EMAIL, SMTP_PASS, SMTP_HOST, SMTP_PORT } = process.env;

  if (!SMTP_EMAIL || !SMTP_PASS || !SMTP_HOST || !SMTP_PORT) {
    console.error("Missing SMTP credentials in environment variables.");
    throw new Error("Missing SMTP credentials in environment variables.");
  }

  const port = parseInt(SMTP_PORT, 10);
  const isSecure = port === 465;

  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: isSecure,
    auth: {
      user: SMTP_EMAIL,
      pass: SMTP_PASS,
    },
    logger: true, // Add these two lines for detailed SMTP logs
    debug: true,
  });

  try {
    await transport.verify();
    console.log("SMTP connection verified successfully.");

    if (!body) {
      console.warn("Email body is empty.");
      throw new Error("Email body is required.");
    }

    revalidatePath("/");

    const info = await transport.sendMail({
      from: '"SoarX" <team@soarx.me>', // Must be verified in Resend
      to,
      subject,
      html: body,
      replyTo: "soarxnetwork@gmail.com",
    });

    console.log("Email sent:", info.messageId);
    return { status: 200, message: "Email sent successfully!" };
  } catch (error: any) {
    console.error("Email sending failed:", error);
    throw new Error(`Email sending failed: ${error.message}`);
  }
};

export const compileActivationTemplate = async (name: string, url: string) => {
  const template = Handlebars.compile(activationTemplate);
  return template({ name, url });
};

export const compileResetPasswordTemplate = async (name: string, url: string) => {
  const template = Handlebars.compile(activationTemplate);
  return template({ name, url });
};