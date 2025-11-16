import { NextResponse } from 'next/server';
import { vehicles } from '@/data/vehicles';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const vehicle = vehicles.find(v => v.id === id);

  if (!vehicle) {
    return NextResponse.json(
      { success: false, error: 'Vehicle not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: vehicle
  });
}
