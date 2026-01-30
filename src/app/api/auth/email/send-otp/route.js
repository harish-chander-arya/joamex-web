import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import EmailOtp from '@/models/EmailOtp';
import { sendEmail } from '@/lib/email';
import Partner from '@/models/Partner';

function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function POST(req) {
    try {
        await connectToDatabase();
        const { email, type } = await req.json(); // type: 'register' or 'login'

        if (!email) {
            return NextResponse.json({ success: false, message: 'Email is required' }, { status: 400 });
        }

        // Optional: Check existence based on type
        const existingPartner = await Partner.findOne({ email });
        if (type === 'register' && existingPartner) {
            return NextResponse.json({ success: false, message: 'Email is already registered. Please login.' }, { status: 400 });
        }
        if (type === 'login' && !existingPartner) {
            return NextResponse.json({ success: false, message: 'Email not found. Please register.' }, { status: 404 });
        }

        const otp = generateOTP();
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 mins

        // Save to DB
        await EmailOtp.findOneAndUpdate(
            { email },
            { otp, expiresAt, verified: false },
            { upsert: true, new: true }
        );

        // Send Email
        const subject = 'Your Verification Code';
        const text = `Your verification code is ${otp}. It expires in 5 minutes.`;
        const html = `<p>Your verification code is <strong>${otp}</strong>. It expires in 5 minutes.</p>`;

        // await sendEmail(email, subject, text, html); 
        // NOTE: In dev without real creds, sendEmail might fail or hang. 
        // If ENV vars not set, we should probably just log it for the user to see or mock it?

        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            await sendEmail(email, subject, text, html);
        } else {
            console.log(`[Mock Email] To: ${email}, OTP: ${otp}`);
            // allow success effectively mocking it
        }

        return NextResponse.json({ success: true, message: 'OTP sent to email' });

    } catch (error) {
        console.error('Send Email OTP Error:', error);
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
