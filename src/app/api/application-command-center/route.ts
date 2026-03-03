import { NextRequest, NextResponse } from 'next/server';
const handler = async (_req: NextRequest) =>
  NextResponse.json({ status: 'ok', message: 'API endpoint active' });
export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;
export const PATCH = handler;