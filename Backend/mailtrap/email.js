import {
  VERIFICATION_EMAIL_TEMPLATE,
  PASSWORD_RESET_REQUEST_TEMPLATE,
  PASSWORD_RESET_SUCCESS_TEMPLATE,
} from "../mailtrap/emailTemplets.js";
import { transporter, sender } from "../mailtrap/mailtrap.js";

export const sendVerificationEmail = async (email, verificationToken) => {
  try {
    const response = await transporter.sendMail({
      from: sender,
      to: email,
      subject: "Verify your email",
      html: VERIFICATION_EMAIL_TEMPLATE.replace("{verificationCode}", verificationToken),
    });

    console.log("Verification email sent successfully:", response.messageId);
  } catch (err) {
    console.error("Error sending verification email:", err);
  }
};

export const sendWelcomeEmail = async (email, name) => {
  try {
    const response = await transporter.sendMail({
      from: sender,
      to: email,
      subject: "Welcome to Potential Coaching Classes!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h2 style="color: #c8102e; margin-top: 0;">Welcome, ${name}!</h2>
          <p style="color: #1f2937; line-height: 1.6;">
            Your email has been verified and your account on the <strong>Potential Coaching Classes (PC² Classes)</strong> portal is now active.
          </p>
          <p style="color: #1f2937; line-height: 1.6;">
            You can now access chapter-wise notes, board PYQs, and important notices anytime.
          </p>
          <p style="color: #6b7280; font-size: 13px; margin-top: 24px;">
            Vaibhav Complex, Opp. Bank of India, MIDC, Cidco Road, Butibori - 441108
          </p>
        </div>
      `,
    });

    console.log("Welcome email sent successfully:", response.messageId);
  } catch (err) {
    console.error("Error sending welcome email:", err);
    throw new Error(`Error sending welcome email: ${err}`);
  }
};

export const sendPasswordResetEmail = async (email, resetCode) => {
  try {
    const response = await transporter.sendMail({
      from: sender,
      to: email,
      subject: "Reset your password",
      html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetCode}", resetCode),
    });

    console.log("Password reset email sent successfully:", response.messageId);
  } catch (err) {
    console.error("Error sending password reset email:", err);
    throw new Error(`Error sending password reset email: ${err}`);
  }
};

export const sendResetSuccessEmail = async (email) => {
  try {
    const response = await transporter.sendMail({
      from: sender,
      to: email,
      subject: "Password Reset Successful",
      html: PASSWORD_RESET_SUCCESS_TEMPLATE,
    });

    console.log("Password reset success email sent successfully:", response.messageId);
  } catch (err) {
    console.error("Error sending password reset success email:", err);
    throw new Error(`Error sending password reset success email: ${err}`);
  }
};
