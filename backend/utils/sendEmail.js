const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendEmail = async (to, subject, text) => {
    try {
        const info = await transporter.sendMail({
            from: `"ShopNext" <${process.env.EMAIL_USER}>`,
            to: to,
            subject: subject,
            text: text
        });

        console.log("Email sent successfully!");
        console.log("Message ID:", info.messageId);
        console.log("Accepted:", info.accepted);
        console.log("Rejected:", info.rejected);

        return info;

    } catch (error) {
        console.log("Email Error:", error);
        throw error;
    }
};

transporter.verify()
    .then(() => console.log("SMTP Connected Successfully"))
    .catch(err => console.log("SMTP Error:", err.message));

module.exports = sendEmail;
