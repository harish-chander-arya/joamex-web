import { NextResponse } from 'next/server';
// Force rebuild
import { getToken } from 'next-auth/jwt';
import connectToDatabase from '@/lib/db';
import Booking from '@/models/Booking';
import Partner from '@/models/Partner';

export async function POST(request) {
    try {
        await connectToDatabase();
        const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

        // If strict on auth:
        // if (!token) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

        const body = await request.json();
        const { items, totalAmount, userDetails, scheduledDate, scheduledTimeSlot } = body;

        // Determine Category. 
        // Logic: Take the category of the first item, or a default.
        // We assume items mainly belong to one category for a single booking flow.
        const category = items[0]?.category || 'General';

        const newBooking = await Booking.create({
            userId: token?.sub || 'guest_user_id',
            userDetails: {
                ...userDetails.address, // Correctly spread address details from frontend
                name: userDetails.name || token?.name || 'Guest User',
                email: userDetails.email || token?.email || 'guest@example.com'
            },
            items,
            totalAmount,
            category,
            status: 'Pending',
            paymentStatus: 'Paid', // Simulating successful payment
            scheduledDate,
            scheduledTimeSlot
        });

        return NextResponse.json({ success: true, bookingId: newBooking._id });

    } catch (error) {
        console.error('Booking Creation Error:', error);
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}

export async function GET(request) {
    try {
        await connectToDatabase();
        const { searchParams } = new URL(request.url);
        const role = searchParams.get('role'); // 'admin', 'partner'
        const partnerCategory = searchParams.get('category'); // e.g. 'Plumber'

        let filter = {};

        if (role === 'partner') {
            if (!partnerCategory) {
                return NextResponse.json({ success: false, message: 'Partner category required' }, { status: 400 });
            }
            // Filter by category (Case Insensitive)
            filter.category = { $regex: new RegExp(`^${partnerCategory}$`, 'i') };
        } else if (role === 'user') {
            // User fetching their own bookings
            const email = searchParams.get('email');
            const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

            if (token?.sub) {
                filter.userId = token.sub;
            } else if (email) {
                // Fallback for hybrid/guest users matching by email
                filter['userDetails.email'] = email;
            } else {
                return NextResponse.json({ success: false, message: 'User identifier required' }, { status: 400 });
            }
        }
        // If 'admin', filter remains empty (fetch all)

        const bookings = await Booking.find(filter).sort({ createdAt: -1 });

        return NextResponse.json({ success: true, bookings });

    } catch (error) {
        console.error('Fetch Bookings Error:', error);
        return NextResponse.json({ success: false, message: error.message }, { status: 500 });
    }
}
