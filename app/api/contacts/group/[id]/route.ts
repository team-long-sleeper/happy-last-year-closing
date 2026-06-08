import { applySetCookie, proxyToService } from '@/lib/serviceProxy';
import { Group } from '@type/contacts.type';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse<Group>> {
  const id = (await params).id;

  const { status, data, setCookie } = await proxyToService(req, {
    url: `/contacts/group/${id}`,
    method: 'GET',
  });

  const response = NextResponse.json<Group>(data, { status });
  return applySetCookie(response, setCookie) as NextResponse<Group>;
}
