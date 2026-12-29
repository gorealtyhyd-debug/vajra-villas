import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { SITE } from '@/lib/site';
import { DEFAULT_PRIVYR_WEBHOOK_URL } from '@/lib/crm';

const LEADS_FILE = path.join(process.cwd(), 'data', 'leads.json');

async function persistLeadLocally(leadRecord: any) {
  try {
    let existing: any[] = [];
    try {
      const content = await fs.readFile(LEADS_FILE, 'utf-8');
      existing = JSON.parse(content);
    } catch {
      existing = [];
    }
    existing.unshift(leadRecord);
    // Keep last 500 leads
    if (existing.length > 500) existing = existing.slice(0, 500);
    await fs.writeFile(LEADS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to persist lead locally:', err);
  }
}

export async function GET() {
  const webhookUrl = DEFAULT_PRIVYR_WEBHOOK_URL;
  const cleanWebhookUrl = webhookUrl.split('#')[0];

  return NextResponse.json({
    status: 'CRM Endpoint Ready',
    configuredWebhookUrl: cleanWebhookUrl ? cleanWebhookUrl.replace(/\/incoming-leads\/[^\/]+\/[^\/]+/, '/incoming-leads/[REDACTED]') : 'Not configured',
    hasWebhook: Boolean(cleanWebhookUrl),
  });
}

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    const webhookUrl = DEFAULT_PRIVYR_WEBHOOK_URL;
    const cleanWebhookUrl = webhookUrl.split('#')[0];

    const leadRecord = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      timestamp: new Date().toISOString(),
      name: data.name?.trim() || 'Anonymous Lead',
      email: data.email?.trim() || '',
      phone: data.phone?.trim() || '',
      unitType: data.unitType || 'Not specified',
      budgetRange: data.budgetRange || 'Not specified',
      message: data.message || '',
      source: data.source || `${SITE.name} Website Campaign`,
      webhookTarget: cleanWebhookUrl,
    };

    // 1. Always save lead locally so no customer enquiry is ever lost
    await persistLeadLocally(leadRecord);

    // 2. Prepare Privyr payload according to Privyr incoming-leads documentation
    const notesSummary = [
      `Project: ${SITE.name}`,
      `Unit: ${data.unitType || 'Not specified'}`,
      `Budget: ${data.budgetRange || 'Not specified'}`,
      data.message ? `Message: ${data.message}` : '',
      `Location: Ganapur, Hyderabad`,
    ].filter(Boolean).join('\n');

    const leadPayload = {
      name: leadRecord.name,
      email: leadRecord.email,
      phone: leadRecord.phone,
      lead_source: leadRecord.source,
      notes: notesSummary,
      other_fields: {
        Project: SITE.name,
        Developer: SITE.legalName,
        Location: `${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.subregion}, ${SITE.address.addressRegion} ${SITE.address.postalCode}`,
        City: SITE.address.subregion || 'Hyderabad',
        State: SITE.address.addressRegion || 'Telangana',
        'RERA Status': SITE.rera ? `TS RERA: ${SITE.rera}` : 'Under Process',
        'Unit Type': data.unitType || '4 BHK G+2 Luxury Villa (267 / 300 Sq. Yds)',
        'Budget Range': data.budgetRange || '₹3.50 – 4.25 Cr',
        Message: data.message || `Enquiry from ${SITE.name} website`,
      },
    };

    console.log(`[CRM] Dispatching lead to Privyr: ${cleanWebhookUrl}`);

    const crmRes = await fetch(cleanWebhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(leadPayload),
    });

    const crmText = await crmRes.text();
    console.log(`[CRM] Privyr response (${crmRes.status}):`, crmText);

    let crmData: any = null;
    try {
      crmData = JSON.parse(crmText);
    } catch {
      // non-JSON
    }

    if (crmRes.ok && (!crmData || crmData.success !== 'False' && crmData.success !== false)) {
      return NextResponse.json({
        success: true,
        message: 'Lead received and synced with Privyr successfully',
        privyrStatus: 'success',
      });
    }

    // Capture specific Privyr error (e.g., "Authentication token is incorrect.")
    const errorMessage = crmData?.message || `Privyr returned status ${crmRes.status}`;
    console.warn(`[CRM Warning] Privyr rejected lead: ${errorMessage}`);

    return NextResponse.json(
      {
        success: false,
        message: errorMessage,
        privyrError: errorMessage,
        status: crmRes.status,
        localSaved: true,
      },
      { status: 200 } // Return 200 so client knows lead is saved locally and can guide user about Privyr config
    );
  } catch (error: any) {
    console.error('API /api/enquire error:', error);
    return NextResponse.json(
      { success: false, message: error?.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
