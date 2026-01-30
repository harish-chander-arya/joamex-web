import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Otp from '@/models/Otp';
import Partner from '@/models/Partner';

export async function POST(req) {
    try {
        await connectToDatabase();
        const { phoneNumber } = await req.json();

        if (!phoneNumber) {
            return NextResponse.json({ success: false, message: 'Phone number is required' }, { status: 400 });
        }

        // Check if phone number is already registered as a partner
        const existingPartner = await Partner.findOne({ phoneNumber });
        if (existingPartner) {
            return NextResponse.json({
                success: false,
                message: 'This phone number is already registered. Please login.',
                isRegistered: true
            }, { status: 400 });
        }

        // Generate OTP
        const otpValue = '123456'; // Hardcoded for demo/testing
        // const otpValue = Math.floor(100000 + Math.random() * 900000).toString(); // Production

        // Save OTP
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

        // Upsert OTP
        await Otp.findOneAndUpdate(
            { phoneNumber },
            { otp: otpValue, expiresAt, verified: false },
            { upsert: true, new: true }
        );

        console.log(`OTP for ${phoneNumber}: ${otpValue}`);

        return NextResponse.json({
            success: true,
            message: 'OTP sent successfully'
        });

    } catch (error) {
        console.error('Send OTP Error:', error);
        return NextResponse.json({ success: false, message: 'Failed to send OTP' }, { status: 500 });
    }
}
