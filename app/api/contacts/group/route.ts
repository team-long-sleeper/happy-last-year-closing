import { CreateGroupBody } from '@type/contacts.type';
import { applySetCookie, proxyToService } from '@/lib/serviceProxy';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = CreateGroupBody.safeParse(body);

  if (!parsed.success) return Response.json({ error: parsed.error }, { status: 400 });

  const { status, data, setCookie } = await proxyToService(req, {
    method: 'POST',
    url: '/contacts/group',
    body: { ...body },
  });

  return applySetCookie(NextResponse.json(data, { status }), setCookie);
}
