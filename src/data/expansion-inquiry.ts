// Dedicated Tally inquiry form for WOA 2.0 markets only.
export const expansionInquiryFormId = '1WE98Q';
export type ExpansionInquiryService = 'Bartending Services' | 'Mixology Classes';

export function expansionInquiryLinks(city: string, service: ExpansionInquiryService) {
  // Tally needs corresponding hidden fields/default answers to preselect these.
  // Until they are configured, visitors can select the city and service themselves.
  const params = new URLSearchParams({ city, service });
  const publicUrl = `https://tally.so/r/${expansionInquiryFormId}?${params}`;
  const embedParams = new URLSearchParams(params);
  embedParams.set('alignLeft', '1');
  embedParams.set('hideTitle', '1');
  const embedUrl = `https://tally.so/embed/${expansionInquiryFormId}?${embedParams}`;
  return { publicUrl, embedUrl };
}
