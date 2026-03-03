import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';
// 1. Initialize Clients
const resend = new Resend(process.env.RESEND_API_KEY);

// 2. Define Validation Schema
const bookingSchema = z.object({
  name: z.string().min(2, "Ім'я надто коротке"),
  phone: z.string().min(10, 'Некоректний номер телефону'),
  total: z.number(),
  config: z.object({
    frame: z.enum(['oval', 'rect']),
    size: z.enum(['2m', '2.5m', '3m']),
    balloons: z.boolean(),
    balloonDescription: z.string().optional(),
    balloonCount: z.number().optional(),
    flowers: z.boolean(),
    flowerDescription: z.string().optional(),
    flowerCount: z.number().optional(),
    neonText: z.string().optional(),
  }),
  honeypot: z.string().optional(), // Anti-spam field
});

export async function POST(req: NextRequest) {
  try {
    // 3. Parse Body
    const body = await req.json();

    // 4. Honeypot check
    if (body.honeypot) {
      console.warn('Bot detected via honeypot field');
      return NextResponse.json({ message: 'Spam detected' }, { status: 400 });
    }

    // 5. Validation
    const result = bookingSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { message: 'Невалідні дані', errors: result.error.message },
        { status: 400 }
      );
    }

    const { name, phone, total, config } = result.data;

    // 7. Send Email via Resend
    const { data, error } = await resend.emails.send({
      from: 'PhotoZone <onboarding@resend.dev>', // Update with your verified domain in production
      to: process.env.CONTACT_EMAIL || 'your-email@example.com',
      subject: `Нове бронювання: ${name}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 10px; padding: 20px;">
          <h2 style="color: #d4af37; border-bottom: 2px solid #f9f1f1; padding-bottom: 10px;">Нове замовлення фотозони</h2>
          
          <div style="margin-bottom: 20px;">
            <h3 style="margin-bottom: 5px;">Контакти клієнта:</h3>
            <p style="margin: 0;"><strong>Ім'я:</strong> ${name}</p>
            <p style="margin: 0;"><strong>Телефон:</strong> ${phone}</p>
          </div>

          <div style="margin-bottom: 20px; background: #fef9f9; padding: 15px; border-radius: 8px;">
            <h3 style="margin: 0 0 10px 0;">Конфігурація:</h3>
            <ul style="list-style: none; padding: 0; margin: 0;">
              <li><strong>Каркас:</strong> ${config.frame === 'oval' ? 'Овал' : 'Прямокутник'}</li>
              <li><strong>Розмір:</strong> ${config.size}</li>
              <li><strong>Кульки:</strong> ${config.balloons ? `Так (${config.balloonDescription}, ${config.balloonCount} шт.)` : 'Ні'}</li>
              <li><strong>Квіти:</strong> ${config.flowers ? `Так (${config.flowerDescription}, ${config.flowerCount} шт.)` : 'Ні'}</li>
              <li><strong>Неоновий напис:</strong> ${config.neonText || 'Відсутній'}</li>
            </ul>
          </div>

          <div style="text-align: right; border-top: 2px solid #f9f1f1; pt-10;">
            <p style="font-size: 1.2rem; font-weight: bold; color: #d4af37;">Загальна вартість: ${total.toLocaleString()} ₴</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ message: 'Помилка відправки листа' }, { status: 500 });
    }

    return NextResponse.json({ message: 'Бронювання успішно надіслано', id: data?.id }, { status: 200 });

  } catch (error) {
    console.error('Booking API Error:', error);
    return NextResponse.json({ message: 'Внутрішня помилка сервера' }, { status: 500 });
  }
}
