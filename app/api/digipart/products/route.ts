import { NextResponse } from 'next/server';

export async function GET() {
  const url =
    'https://jmp.digipart.fr/api/category/product' +
    '?CategoryDescriptionFriendlyURL=nouveautes-139' +
    '&LanguageIsoCode=fr' +
    '&CurrencyIsoCode=EUR' +
    '&Offset=0' +
    '&Limit=29';

  const res = await fetch(url, { cache: 'no-store' });
  const data = await res.json();

  return NextResponse.json(data);
}
