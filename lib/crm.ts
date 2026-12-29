import { SITE } from './site';

export interface LeadFormData {
  name?: string;
  email?: string;
  phone: string;
  unitType?: string;
  budgetRange?: string;
  message?: string;
  source?: string;
}

export interface LeadSubmitResult {
  success: boolean;
  message: string;
  privyrStatus?: string;
  localSaved?: boolean;
}

// Privyr webhook URL (from your reference code / environment variable)
export const DEFAULT_PRIVYR_WEBHOOK_URL = 'https://www.privyr.com/api/v1/incoming-leads/0vZfjMQw/bKY9JFdX';

/**
 * Dispatches lead data to both backend API proxy (/api/enquire and /api/leads)
 * with reliable direct fallback to the Privyr CRM webhook,
 * and triggers Google Ads / Google Tag Manager conversion events.
 */
export async function submitLeadToPrivyr(data: LeadFormData): Promise<LeadSubmitResult> {
  const cleanWebhookUrl = DEFAULT_PRIVYR_WEBHOOK_URL.split('#')[0];

  const leadPayload = {
    name: data.name?.trim() || 'Anonymous Lead',
    email: data.email?.trim() || '',
    phone: data.phone?.trim() || '',
    lead_source: data.source || `${SITE.name} Website Campaign`,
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

  let isSuccess = false;

  // 1. Try backend API proxy /api/enquire (and /api/leads)
  try {
    const res = await fetch('/api/enquire', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    const responseText = await res.text();
    let resData: any = null;
    try {
      resData = JSON.parse(responseText);
    } catch {
      // Response not JSON (e.g. HTML from static page host)
    }

    if (resData && (resData.success || resData.localSaved)) {
      isSuccess = true;
    }
  } catch (err) {
    console.warn('Backend API submission failed, using direct CRM webhook fallback:', err);
  }

  // 2. Direct fallback to Privyr CRM Webhook if backend proxy did not return success
  if (!isSuccess) {
    try {
      const directRes = await fetch(cleanWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload),
      });

      const directText = await directRes.text();
      let directData: any = null;
      try {
        directData = JSON.parse(directText);
      } catch {
        // Non-JSON response
      }

      if (directRes.ok || (directData && directData.success)) {
        isSuccess = true;
      }
    } catch (directErr) {
      console.error('Direct Privyr submission failed:', directErr);
    }
  }

  if (isSuccess) {
    // 1. Trigger Google Tag Manager conversion events
    if (typeof window !== 'undefined') {
      (window as any).dataLayer = (window as any).dataLayer || [];
      (window as any).dataLayer.push({
        event: 'godrej_form_success',
        event_category: 'Lead',
        event_action: 'Submit Enquiry Form',
        unit_type: data.unitType || 'Not Specified',
        budget_range: data.budgetRange || 'Not Specified',
        phone: data.phone,
        lead_source: data.source || `${SITE.name} Website`,
      });
      (window as any).dataLayer.push({
        event: 'form_success',
        event_name: 'lead_form_submitted',
        event_category: 'Lead',
        event_action: 'Submit Enquiry Form',
        unit_type: data.unitType || 'Not Specified',
        budget_range: data.budgetRange || 'Not Specified',
        phone: data.phone,
        lead_source: data.source || `${SITE.name} Website`,
      });

      // 2. Trigger standard Google Ads gtag events
      if (typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'generate_lead', {
          event_category: 'Engagement',
          event_label: data.unitType || `${SITE.name} Lead`,
          value: 1.0,
          currency: 'INR',
        });

        (window as any).gtag('event', 'conversion', {
          send_to: 'AW-CONVERSION_ID/CONVERSION_LABEL',
          value: 1.0,
          currency: 'INR',
        });
      }

      // 3. Call global conversion handler if defined
      if (typeof (window as any).gtag_report_conversion === 'function') {
        try {
          (window as any).gtag_report_conversion();
        } catch {
          // ignore
        }
      }
    }

    return {
      success: true,
      message: 'Thank you! Your enquiry has been received. Our team will contact you shortly.',
      privyrStatus: 'success',
    };
  } else {
    return {
      success: false,
      message: 'Failed to submit enquiry. Please try again or call us directly.',
    };
  }
}
