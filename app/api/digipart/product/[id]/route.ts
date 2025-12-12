import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  
  const url =
    `https://jmp.digipart.fr/api/product/${id}` +
    '?LanguageIsoCode=fr' +
    '&CurrencyIsoCode=EUR';

  try {
    const res = await fetch(url, { cache: 'no-store' });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erreur:', error);
    return NextResponse.json({ error: 'pas de produits' }, { status: 404 });
  }
}
