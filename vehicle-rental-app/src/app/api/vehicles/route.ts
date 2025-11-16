import { NextResponse } from 'next/server';
import { vehicles } from '@/data/vehicles';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const location = searchParams.get('location');
  const search = searchParams.get('search');

  let filteredVehicles = vehicles;

  if (type && type !== 'all') {
    filteredVehicles = filteredVehicles.filter(v => v.type === type);
  }

  if (location && location !== 'all') {
    filteredVehicles = filteredVehicles.filter(v => v.location === location);
  }

  if (search) {
    const searchLower = search.toLowerCase();
    filteredVehicles = filteredVehicles.filter(v => 
      v.name.toLowerCase().includes(searchLower) ||
      v.brand.toLowerCase().includes(searchLower)
    );
  }

  return NextResponse.json({
    success: true,
    data: filteredVehicles,
    count: filteredVehicles.length
  });
}
