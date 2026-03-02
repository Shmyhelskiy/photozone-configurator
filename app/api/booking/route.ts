import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    console.log('--- New PhotoZone Booking ---');
    console.log('Name:', body.name);
    console.log('Phone:', body.phone);
    console.log('Total Price:', body.total);
    console.log('Configuration:', body.config);
    console.log('-----------------------------');

    return NextResponse.json({ message: 'Booking received' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Error processing booking' }, { status: 500 });
  }
}
