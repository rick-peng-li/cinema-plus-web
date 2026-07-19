import nodemailer from 'nodemailer';

const mail = {};

mail.sendEMail = async (options) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
  return transporter.sendMail(options);
};

export default mail;