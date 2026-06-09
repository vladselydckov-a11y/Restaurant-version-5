import { NextResponse } from 'next/server';
import { sampleSummary } from '../../../../lib/sampleData';

function buildReport(summary) {
  const revenue = summary.metrics.find((m) => m.key === 'revenue')?.value;
  const checks = summary.metrics.find((m) => m.key === 'checks')?.value;
  const avgCheck = summary.metrics.find((m) => m.key === 'avgCheck')?.value;

  const dishes = summary.topDishes
    .slice(0, 3)
    .map((dish, index) => `${index + 1}. ${dish.name} — ${dish.revenue}`)
    .join('\n');

  const recs = summary.ai.recommendations
    .map((item, index) => `${index + 1}. ${item}`)
    .join('\n');

  return `📊 Отчёт: ${summary.restaurant.name}\n\nВыручка: ${revenue}\nЧеки: ${checks}\nСредний чек: ${avgCheck}\n\nТоп блюд:\n${dishes}\n\nAI-вывод:\n${summary.ai.summary}\n\nЧто сделать:\n${recs}`;
}

export async function POST(request) {
  const { chatId } = await request.json().catch(() => ({}));
  const botToken = process.env.BOT_TOKEN;

  if (!botToken) {
    return NextResponse.json({ ok: false, error: 'BOT_TOKEN is missing' }, { status: 500 });
  }

  if (!chatId) {
    return NextResponse.json({ ok: false, error: 'chatId is required' }, { status: 400 });
  }

  const text = buildReport(sampleSummary);

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text })
  });

  const result = await response.json();
  return NextResponse.json(result, { status: response.ok ? 200 : 400 });
}
