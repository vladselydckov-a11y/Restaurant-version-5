import { NextResponse } from 'next/server';
import { buildDynamicSummary } from '../../../lib/sampleData';

export async function GET() {
  // Demo-live: данные меняются при каждом запросе, чтобы главный экран не был статичным.
  // Боевой шаг: заменить buildDynamicSummary() на чтение из Supabase / Google Sheets / iiko API.
  return NextResponse.json(buildDynamicSummary());
}
