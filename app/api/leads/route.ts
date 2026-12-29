import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export { POST } from '../enquire/route';

const LEADS_FILE = path.join(process.cwd(), 'data', 'leads.json');

export async function GET() {
  try {
    let leads: any[] = [];
    try {
      const content = await fs.readFile(LEADS_FILE, 'utf-8');
      leads = JSON.parse(content);
    } catch {
      leads = [];
    }

    return NextResponse.json({
      total: leads.length,
      leads,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
