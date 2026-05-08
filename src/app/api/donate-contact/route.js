// Donate contact form: POST name, phone, desiredItems → Telegram (optional).
// Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in env for Telegram notifications.

export async function POST(request) {
  try {
    const { name, phone, desiredItems } = await request.json();

    if (!name || !phone || !desiredItems) {
      return Response.json({
        error: 'Name, phone, and desired items are required',
      }, { status: 400 });
    }

    const trimmedName = String(name).trim();
    const trimmedPhone = String(phone).trim();
    const trimmedItems = String(desiredItems).trim();

    if (!trimmedName || !trimmedPhone || !trimmedItems) {
      return Response.json({
        error: 'Name, phone, and desired items are required',
      }, { status: 400 });
    }

    let telegramSuccess = false;
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (botToken && chatId) {
      try {
        const text = [
          '🪑 Donate form (osco.blog)',
          '',
          `👤 Name: ${trimmedName}`,
          `📱 Phone: ${trimmedPhone}`,
          `📋 Desired items: ${trimmedItems}`,
        ].join('\n');

        const response = await fetch(
          `https://api.telegram.org/bot${botToken}/sendMessage`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: chatId,
              text,
              parse_mode: 'HTML',
            }),
          }
        );

        const data = await response.json();
        if (data.ok) {
          telegramSuccess = true;
        } else {
          console.error('Telegram sendMessage error:', data.description);
        }
      } catch (err) {
        console.error('Telegram request error:', err.message);
      }
    } else {
      console.log('Telegram not configured (TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID missing)');
    }

    return Response.json({
      success: true,
      message: "Thanks! We'll get back to you soon.",
      telegramSent: telegramSuccess,
    });
  } catch (error) {
    console.error('Donate contact error:', error);
    return Response.json({
      error: 'Something went wrong. Please try again.',
    }, { status: 500 });
  }
}
