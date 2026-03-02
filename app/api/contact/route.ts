import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Log data to console as requested
    console.log('--- New Contact Form Request ---');
    console.log('Name:', body.name);
    console.log('Phone:', body.phone);
    console.log('Message:', body.message);
    console.log('--------------------------------');

    return NextResponse.json({ message: 'Success' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'Error processing request' }, { status: 500 });
  }
}
