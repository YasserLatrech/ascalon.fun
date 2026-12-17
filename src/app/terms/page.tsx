import type { Metadata } from 'next';
import { buildPageMetadata } from '@/application/seo.service';
import { PolicyDocumentView } from '@/components/macro/PolicyDocumentView';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Use — Ascalon.fun',
  description:
    'Terms of Use covering personal reference access, automated scraping boundaries, intellectual property notice, and informational disclaimers for Ascalon.fun.',
  path: '/terms',
  type: 'website',
});

export default function TermsPage() {
  return (
    <PolicyDocumentView
      path="/terms"
      breadcrumbLabel="Terms of Use"
      title="Terms of Use &amp; Legal Notice"
      updatedLabel="Dec 17, 2026"
      intro="By accessing Ascalon.fun, you agree to use our strategy guides, tier lists, and databases for lawful informational reference."
      sections={[
        {
          id: 'license',
          heading: 'Permitted Reference & Automated Access',
          paragraphs: [
            'Pages, build tables, and RSS feeds published on Ascalon.fun are provided free for personal gameplay reference and legitimate search indexing as described in /robots.txt. Excessive automated scraping, denial-of-service traffic, or republishing full databases verbatim without attribution is prohibited.',
          ],
        },
        {
          id: 'accuracy',
          heading: 'No Warranty on Live-Service Changes',
          paragraphs: [
            'Live-service mobile and gacha titles regularly adjust skill coefficients, banner schedules, and coupon expiration rules without advance notice. All tier rankings and stat numbers are provided as informational reference as of the listed update date.',
          ],
        },
        {
          id: 'trademarks',
          heading: 'Game Trademarks & Copyright Notice',
          paragraphs: [
            'All official game logos, character artwork, names, and universe assets referenced on Ascalon.fun belong exclusively to their respective developers and publishers. We do not host unauthorized copyrighted game binaries, private servers, or paid exploits—every database entry is informational gameplay strategy reference.',
            'Rights holders may contact admin@ascalon.fun for attribution updates or takedown requests, and continued use of the site constitutes acceptance of these updated terms.',
          ],
        },
      ]}
    />
  );
}
