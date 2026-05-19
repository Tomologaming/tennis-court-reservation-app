import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const sendReservationConfirmation = async (
  email: string,
  userName: string,
  courtName: string,
  startTime: Date,
  endTime: Date
) => {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: `🎾 Buchung bestätigt - ${courtName}`,
      html: `
        <h2>Hallo ${userName}!</h2>
        <p>Deine Buchung wurde bestätigt:</p>
        <ul>
          <li><strong>Platz:</strong> ${courtName}</li>
          <li><strong>Von:</strong> ${startTime.toLocaleString('de-DE')}</li>
          <li><strong>Bis:</strong> ${endTime.toLocaleString('de-DE')}</li>
        </ul>
        <p>Viel Erfolg beim Spiel!</p>
      `,
    });
  } catch (error) {
    console.error('Failed to send email:', error);
  }
};

export const sendReminderEmail = async (
  email: string,
  userName: string,
  courtName: string,
  startTime: Date
) => {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: `🎾 Erinnerung: Dein Spiel in 1 Stunde!`,
      html: `
        <h2>Hallo ${userName}!</h2>
        <p>Dein Tennismatch startet in 1 Stunde!</p>
        <ul>
          <li><strong>Platz:</strong> ${courtName}</li>
          <li><strong>Startzeit:</strong> ${startTime.toLocaleString('de-DE')}</li>
        </ul>
        <p>Bis dann!</p>
      `,
    });
  } catch (error) {
    console.error('Failed to send reminder email:', error);
  }
};

export const sendPlayerInvite = async (
  email: string,
  inviterName: string,
  courtName: string,
  startTime: Date,
  inviteLink: string
) => {
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: email,
      subject: `🎾 ${inviterName} lädt dich zu einem Tennisspiel ein!`,
      html: `
        <h2>Tenniseinladung!</h2>
        <p>${inviterName} lädt dich zu einem Match ein:</p>
        <ul>
          <li><strong>Platz:</strong> ${courtName}</li>
          <li><strong>Zeit:</strong> ${startTime.toLocaleString('de-DE')}</li>
        </ul>
        <p><a href="${inviteLink}">Hier klicken um zu antworten</a></p>
      `,
    });
  } catch (error) {
    console.error('Failed to send invite email:', error);
  }
};
