// The structured data every feature page carries (Pick 'Em, Community, Ask
// VOLI, The Grid): the page itself, its breadcrumb and its questions, tied to
// the site's own Organization, WebSite and app records.
import { faqSchema, type Faq } from './voli-facts';
import { SITE_URL } from './site';

interface FeaturePage {
  url: string;
  /** The page's name, without the site's name. */
  name: string;
  description: string;
  /** What the page is about, in a few plain words. */
  about: string;
  /** The page's name in the breadcrumb. */
  crumb: string;
  faqs: Faq[];
}

export function featureSchema({ url, name, description, about, crumb, faqs }: FeaturePage) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: 'en-US',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      about: { '@type': 'Thing', name: about },
      mentions: { '@id': `${SITE_URL}/#app` },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      dateModified: new Date().toISOString().slice(0, 10),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'VOLI', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: crumb, item: url },
      ],
    },
    faqSchema(faqs, url),
  ];
}
