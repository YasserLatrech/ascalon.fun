import type { Metadata } from 'next';
import { buildPageMetadata } from '@/application/seo.service';
import { PolicyDocumentView } from '@/components/macro/PolicyDocumentView';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy & Advertising Disclosure — Ascalon.fun',
  description:
    'Privacy Policy explaining analytics, anonymized IP hashing for community polls, cookies, and third-party advertising disclosures on Ascalon.fun.',
  path: '/privacy',
  type: 'website',
});

export default function PrivacyPage() {
  return (
    <PolicyDocumentView
      path="/privacy"
      breadcrumbLabel="Privacy Policy"
      title="Privacy Policy &amp; Advertising Disclosure"
      updatedLabel="Dec 17, 2026"
      intro="Ascalon.fun respects visitor privacy and operates with zero mandatory registration or account paywalls. This notice explains what technical data and cookies are processed when you browse our strategy guides."
      sections={[
        {
          id: 'analytics',
          heading: 'Traffic Analytics & Aggregate Telemetry',
          paragraphs: [
            'Ascalon.fun uses Google Analytics and privacy-focused aggregate route telemetry to measure page performance and discover which game guides readers need most. We do not sell personal profiles, require sign-ups, or store personal passwords.',
          ],
        },
        {
          id: 'polls',
          heading: 'Community Polls & Abuse Prevention',
          paragraphs: [
            'When visitors vote on upcoming release calendar polls or game hype rankings, IP addresses are one-way hashed strictly for single-vote-per-IP rate limiting and spam prevention, never published or shared publicly.',
          ],
        },
        {
          id: 'ads',
          heading: 'Third-Party Advertising & Cookies',
          paragraphs: [
            'To keep all 17 wiki hubs free without subscriptions, Ascalon.fun displays third-party advertising placements across guide and portal layouts. Third-party ad partners may use standard browser cookies or non-identifying technical signals to serve and cap ad creatives in accordance with applicable privacy laws. Visitors can manage, block, or clear cookies anytime via their browser privacy controls.',
            'Security and CDN infrastructure logs are maintained strictly to protect origin uptime, mitigate automated abusive traffic, and allow legitimate search indexing crawlers access to public guide URLs. For privacy requests or data-handling questions, contact admin@ascalon.fun.',
          ],
        },
      ]}
    />
  );
}
