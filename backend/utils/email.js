const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

exports.sendVerificationEmail = async (email, link) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Verify Your Email - Dayflow HRMS',
      html: `<p>Please verify your email by clicking the link below:</p><a href="${link}">${link}</a>`
    };

    await transporter.sendMail(mailOptions);
    console.log(`Verification email sent to ${email}`);
  } catch (error) {
    console.error('Email send error:', error);
  }
};

exports.sendLeaveStatusEmail = async (email, status) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: email,
      subject: `Leave Request Update - ${status}`,
      html: `<p>Your leave request has been <b>${status}</b>.</p>`
    };

    await transporter.sendMail(mailOptions);
    console.log(`Leave status email sent to ${email}`);
  } catch (error) {
    console.error('Email send error:', error);
  }
};
