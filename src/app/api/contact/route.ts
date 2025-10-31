import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: Request) {
	try {
		const { email, name, message } = await request.json()

		if (!email || !name || !email.includes('@')) {
			return NextResponse.json(
				{ error: 'Invalid data' },
				{ status: 400 }
			)
		}

		const transporter = nodemailer.createTransport({
			service: 'gmail', // SMTP smtp.gmail.com
			auth: {
				user: process.env.EMAIL_USER, // YOUR EMAIL
				pass: process.env.EMAIL_PASS, // EMAIL PASS
			},
		})

		const mailOptions = {
			from: process.env.EMAIL_USER, // Email from ---->
			to: process.env.RECIPIENT_EMAIL, // Email to <----
			subject: 'New Subscribe',
			html: `
				<h2>New message from contact form</h2>
				<p><strong>Name:</strong> ${name}</p>
				<p><strong>Email:</strong> ${email}</p>
				<p><strong>Message:</strong><br/>${message}</p>
			`,
			replyTo: email,
		}

		await transporter.sendMail(mailOptions)

		return NextResponse.json(
			{ message: 'Email sent successfully' },
			{ status: 200 }
		)
	} catch (error) {
		console.error(error)
		return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
	}
}
