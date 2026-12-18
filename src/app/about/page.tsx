import type { Metadata } from 'next';
import { buildPageMetadata } from '@/application/seo.service';
import { PolicyDocumentView } from '@/components/macro/PolicyDocumentView';

export const revalidate = 300;

export const metadata: Metadata = buildPageMetadata({
  title: 'About Ascalon.fun & Content Standards',
  description:
    'Learn how Ascalon.fun maintains verified English gacha strategy wikis, tier lists, redeem code tracking, patch verification, and official copyright attribution.',
  path: '/about',
  type: 'website',
});

export default function AboutPage() {
  return (
    <PolicyDocumentView
      path="/about"
      breadcrumbLabel="About & Policy"
      title="About Ascalon.fun &amp; Content Standards"
      updatedLabel="Dec 18, 2026"
      intro="Ascalon.fun is an independent English mobile and gacha strategy wiki portal providing unit tier lists, character builds, active redeem codes, reroll guides, and global release calendars."
      sections={[
        {
          id: 'coverage',
          heading: 'Wiki Verification & Patch Update Workflow',
          paragraphs: [
            'Every wiki hub on Ascalon.fun focuses exclusively on titles with official English or Global servers—covering Star Savior alongside Arknights: Endfield, Silver Palace, NTE, Azur Promilia, Stella Sora, ANANTA, Blue Archive, Wizardry Variants Daphne, Fate/Grand Order, Arknights, Puzzle & Dragons, Pixel Heroes, SD Gundam G Generation Eternal, Slime: Isekai Memories, and BanG Dream! Our Notes—structured around concrete in-game data, active banner schedules, pity ceilings, and verified redemption requirements.',
            'Redeem and promo codes are labeled with exact rewards, server or account restrictions, and expiration windows where announced by publishers, and past campaigns are moved cleanly to archive sections so players do not waste time on expired codes.',
          ],
        },
        {
          id: 'independence',
          heading: 'Unofficial Fan Resource & Publisher Attribution',
          paragraphs: [
            'Ascalon.fun is an unofficial community reference portal and is not affiliated with, endorsed by, or sponsored by STUDIOBSIDE, Nexon, Yostar, Hypergryph, Manjuu, Bandai Namco, Hotta Studio, NetEase, Type-Moon, GungHo, HaoPlay, Drecom, or Bushiroad. All game titles, character names, artwork, and trademarks remain the property of their respective owners.',
          ],
        },
        {
          id: 'corrections',
          heading: 'Corrections & Reader Transparency',
          paragraphs: [
            'Character tier evaluations and build priorities reflect current patch metas and boss rotations and are revised whenever balance patches, new limited pickups, or global launches ship. For data corrections or inquiries, contact admin@ascalon.fun.',
          ],
        },
      ]}
    />
  );
}
