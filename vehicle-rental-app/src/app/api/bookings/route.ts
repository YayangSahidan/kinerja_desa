import { NextResponse } from 'next/server';
import { Booking } from '@/types/vehicle';

// In-memory storage for demo purposes
// In production, this would be stored in a database
const bookings: Booking[] = [];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const {
      vehicleId,
      customerName,
      customerPhone,
      customerEmail,
      startDate,
      endDate,
      withDriver,
      totalDays,
      totalPrice
    } = body;

    // Validate required fields
    if (!vehicleId || !customerName || !customerPhone || !customerEmail || !startDate || !endDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create booking
    const booking: Booking = {
      id: `BK-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      vehicleId,
      customerName,
      customerPhone,
      customerEmail,
      startDate,
      endDate,
      withDriver: withDriver || false,
      totalDays: totalDays || 1,
      totalPrice: totalPrice || 0,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    bookings.push(booking);

    return NextResponse.json({
      success: true,
      message: 'Booking created successfully',
      data: booking
    }, { status: 201 });

  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    data: bookings,
    count: bookings.length
  });
}
