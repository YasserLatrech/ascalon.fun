import type { Metadata } from 'next';
import type {
  CharacterEntity,
  ArcanaEntity,
  StarSaviorGuideArticle,
  StarSaviorGuideSpecialKind,
} from '@/domain/schemas';
import type { SilverPalaceCharacterEntity } from '@/domain/silver-palace.schemas';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ascalon.fun').replace(
  /\/$/,
  ''
);

export const SITE_NAME = 'Ascalon.fun';
export const SITE_LASTMOD_ISO = '2026-11-16T14:20:00.000Z';

export const MIN_INDEXABLE_GUIDE_UNIQUE_WORDS = 130;

const INDEXABLE_SPECIAL_KINDS: ReadonlySet<StarSaviorGuideSpecialKind> = new Set([
  'pvp-ranking',
  'sr-char-ranking',
  'sr-arcana-ranking',
  'event-checker',
  'char-stats-table',
  'voice-actors-db',
  'birthday-db',
]);

const SUB_STAGE_STUB_PATTERN = /^(?:operation-\d|cube-(?:step|extra)-)/i;

function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/** Counts unique editorial words across a guide's lead and sections (excluding duplicated lead stubs). */
export function computeGuideUniqueWordCount(guide: StarSaviorGuideArticle): number {
  const leadTrimmed = guide.lead.trim();
  const sectionText = guide.sections
    .flatMap((sec) => [
      sec.heading,
      ...sec.paragraphs.filter(
        (p) =>
          p.trim() !== leadTrimmed &&
          !p.startsWith('Use the related rankings and database links below')
      ),
      ...(sec.bullets ?? []),
      ...(sec.table ? [...sec.table.headers, ...sec.table.rows.flat()] : []),
    ])
    .join(' ');

  return countWords(`${leadTrimmed} ${sectionText}`);
}

/**
 * Determines whether a guide page is substantive and unique enough for Google indexation.
 * Thin single-sentence stubs, consolidated micro stage walkthroughs, fake community boards,
 * and client-only widget pages are marked noindex, follow to prevent index bloat.
 */
export function isGuideIndexable(guide: StarSaviorGuideArticle): boolean {
  if (guide.noIndex) return false;
  if (guide.category === 'Community') return false;
  if (SUB_STAGE_STUB_PATTERN.test(guide.slug)) return false;

  if (guide.specialKind) {
    return INDEXABLE_SPECIAL_KINDS.has(guide.specialKind);
  }

  return computeGuideUniqueWordCount(guide) >= MIN_INDEXABLE_GUIDE_UNIQUE_WORDS;
}

/** Filters guides down to the canonical search-indexable subset (used by sitemap and GEO manifests). */
export function getIndexableStarSaviorGuides(
  guides: ReadonlyArray<StarSaviorGuideArticle>
): StarSaviorGuideArticle[] {
  return guides.filter(isGuideIndexable);
}

export interface BreadcrumbItemInput {
  name: string;
  path: string;
}

export interface PageMetadataInput {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  ogImage?: string;
  ogImageAlt?: string;
  type?: 'website' | 'article';
  keywords?: string[];
  noIndex?: boolean;
}

export function resolveAbsoluteUrl(urlOrPath: string): string {
  if (/^https?:\/\//i.test(urlOrPath)) {
    return urlOrPath;
  }
  const normalizedPath = urlOrPath.startsWith('/') ? urlOrPath : `/${urlOrPath}`;
  return `${SITE_URL}${normalizedPath}`;
}

export function truncateMetaDescription(raw: string, maxLen = 158): string {
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  if (cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const cutoff = lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced;
  return `${cutoff.replace(/[.,;:!?-]+$/, '')}…`;
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function buildPageMetadata(input: PageMetadataInput): Metadata {
  const canonicalPath = input.path === '/' ? '/' : input.path.replace(/\/$/, '');
  const canonicalUrl = resolveAbsoluteUrl(canonicalPath);
  const description = truncateMetaDescription(input.description);
  const imageUrl = resolveAbsoluteUrl(input.ogImage || '/banners/home/en_home_01.webp');
  const imageAlt = input.ogImageAlt || input.title;

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description,
    ...(input.keywords && input.keywords.length > 0 ? { keywords: input.keywords } : {}),
    ...(input.noIndex
      ? {
          robots: {
            index: false,
            follow: true,
            googleBot: {
              index: false,
              follow: true,
            },
          },
        }
      : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: input.absoluteTitle ? input.title : `${input.title} | ${SITE_NAME}`,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: input.type || 'website',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: input.absoluteTitle ? input.title : `${input.title} | ${SITE_NAME}`,
      description,
      images: [imageUrl],
    },
  };
}

export function buildBreadcrumbNode(items: BreadcrumbItemInput[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: resolveAbsoluteUrl(item.path),
    })),
  };
}

export const HOME_PORTAL_FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: 'What is Ascalon.fun?',
    a: 'Ascalon.fun is an English mobile and gacha strategy wiki portal offering entity-verified tier lists, coupon codes, reroll guides, character build databases, upcoming global release calendars with 1-vote-per-IP reader polls, and daily App Store rankings.',
  },
  {
    q: 'Which strategy wikis are live on Ascalon.fun right now?',
    a: 'The flagship live wiki on Ascalon.fun is the complete English Star Savior Strategy Wiki (Patch v2.4), covering all 59 playable Saviors with Lv.200 stats, 85 Arcana cards, PvE and PvP Gauntlet tier lists, Reroll guides, active promo codes, Journey Event Choice Checker, and verified strategy guides.',
  },
  {
    q: 'Which strategy wiki is launching next on Ascalon.fun?',
    a: 'Upcoming global releases such as Azur Promilia, Silver Palace, and ANANTA (January 15, 2027 Global) are tracked on the release calendar and queued for full strategy wikis once active titles establish organic search coverage.',
  },
  {
    q: 'Is Ascalon.fun free to browse without registration?',
    a: 'Yes — Ascalon.fun operates as a 100% free, fast static-cached strategy wiki and tier list database with zero paywalls or mandatory registration.',
  },
];

export function buildPublisherReference(): Record<string, unknown> {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    knowsAbout: [
      'Star Savior Strategy Wiki',
      'Gacha Game Tier Lists',
      'Upcoming Gacha Release Calendar',
      'ANANTA',
    ],
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/brand/ascalon-logo.png`,
    },
  };
}

export function buildHomePortalJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          'Mobile game rankings, upcoming gacha release calendar with reader votes, App Store grossing charts, and complete English strategy wikis.',
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_URL}/?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: 'Ascalon.fun — Mobile Game Rankings, Release Calendar & Strategy Wiki',
        description:
          'Mobile & gacha game strategy portal featuring top strategy wikis, upcoming game release calendar with 1-vote-per-IP reader rankings, and daily App Store charts.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/starsavior#videogame` },
        dateModified: SITE_LASTMOD_ISO,
      },
      {
        '@type': 'ItemList',
        name: 'Featured Strategy Wiki Hubs on Ascalon.fun',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: 5,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Star Savior Strategy Wiki (Complete English Database)',
            url: `${SITE_URL}/starsavior`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Star Savior Strongest Character Tier List',
            url: `${SITE_URL}/starsavior/tier-list`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Star Savior Reroll Tier List & Fast Reroll Guide',
            url: `${SITE_URL}/starsavior/reroll`,
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Star Savior All 59 Characters Lv.200 Database',
            url: `${SITE_URL}/starsavior/characters`,
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Star Savior Strongest Arcana Tier List (85 Cards)',
            url: `${SITE_URL}/starsavior/arcana`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: HOME_PORTAL_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

export const STAR_SAVIOR_PORTAL_FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: 'What kind of game is Star Savior?',
    a: 'Star Savior is a content-packed Training RPG that fuses Training Simulation × Turn-Based Command Battles × Idle Progression mechanics.',
  },
  {
    q: 'Can I play Star Savior on PC?',
    a: 'Yes — Star Savior is playable on PC via the official Steam version with full cross-save account linking.',
  },
  {
    q: 'Can I change my name, and are duplicate names allowed?',
    a: 'Both changing your name and using duplicate Commander names are supported. Changing your name requires a dedicated item: your first name change is effectively free, while subsequent changes require purchasing the rename item with Starlight Gems, so frequent name changes are not recommended.',
  },
  {
    q: 'What should I exchange Observation Reports for?',
    a: 'Prioritize discounted sale items (such as Observation Tickets and enhancement materials) and Remnant Cores (required for SR Guardian Star Awakening & Engraving) first. Next in line is the Break Skill Support Plan, though raising Break Skill levels offers relatively modest returns—so if you are short on Observation Reports, you can safely hold off on it.',
  },
  {
    q: 'What should I do if I cannot clear Rescue Journey?',
    a: "First, raise your Savior's Resonance Stage to boost starting Rescue Journey stats. Second, prepare parent Stellar Archives with strong Stat Blessings. Clearing Rescue Journey comes down to your overall evaluation rank, so select training options that keep your total rank as high as possible.",
  },
];

export function buildStarSaviorPortalJsonLd(patchVersion: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'VideoGame',
        '@id': `${SITE_URL}/starsavior#videogame`,
        name: 'Star Savior',
        alternateName: ['スターセイヴァー', 'StarSavior'],
        description:
          'Star Savior is a Training RPG combining Rescue Journey character simulation, 85 Arcana training decks, and turn-based command battles across PC (Steam), iOS, and Android.',
        genre: ['Training RPG', 'Turn-Based RPG', 'Simulation RPG'],
        gamePlatform: ['PC (Steam)', 'iOS', 'Android'],
        operatingSystem: 'Windows, iOS, Android',
        applicationCategory: 'GameApplication',
        softwareVersion: patchVersion,
        image: resolveAbsoluteUrl('/banners/starsavior/eyecatch/gameinfo_01.webp'),
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
        sameAs: ['https://starsavior.com', 'https://x.com/StarSavior_JP'],
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun Home', path: '/' },
        { name: 'Star Savior Wiki', path: '/starsavior' },
      ]),
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/starsavior#faq`,
        mainEntity: STAR_SAVIOR_PORTAL_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildFaqNode(
  id: string,
  faqs: ReadonlyArray<{ q: string; a: string }>,
): Record<string, unknown> {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export const STAR_SAVIOR_TIER_LIST_FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: 'Who are the strongest SSS Tier characters in Star Savior (Patch v2.4)?',
    a: 'The top SSS Tier Saviors in Star Savior Patch v2.4 are Witch of Favoritism, Amora, Professor M, Carmen: Eternal Promise, Bunnygirl Charlotte, and Smile: Sunshine Cat, dominating PvE campaign, Cube Palace bosses, and high-tier team compositions.',
  },
  {
    q: 'How often is the Star Savior Tier List updated on Ascalon.fun?',
    a: 'The Star Savior Tier List is continuously synced with live meta updates alongside new SSR pickups (such as Guile and Frey: Noble Princess) and Patch v2.4 boss rotations.',
  },
];

export const STAR_SAVIOR_REROLL_FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: 'How long does it take to reroll in Star Savior?',
    a: 'A single reroll run in Star Savior takes roughly 10 minutes via the tutorial guest account flow before deciding whether to bind or reset.',
  },
  {
    q: 'Which characters and Arcana should new players reroll for first?',
    a: 'Prioritize SS/SSS reroll Saviors such as Carmen: Eternal Promise, Amora, or Bunnygirl Charlotte paired with high-value Power/Endurance SSR Arcana cards like The Indomitable Masterpiece or Customized Training to Cover Weaknesses.',
  },
];

export const STAR_SAVIOR_CHARACTERS_FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: 'How many playable Saviors are in the Star Savior database?',
    a: 'Ascalon.fun indexes all 59 playable Star Savior units (51 SSR and 8 SR) with exact Lv.200 stats (ATK, HP, DEF, SPD), Attributes (Sun, Moon, Star, Order, Chaos), Classes, Resonance materials, and Voice Actors (CV).',
  },
];

export const STAR_SAVIOR_ARCANA_FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: 'How many Arcana cards exist in Star Savior and which stat tags matter most?',
    a: 'There are 85 Arcana cards in Star Savior (50 SSR, 15 SR, and 20 R) categorized across Power, Health, Endurance, Focus, and Protect stat tags used to build Rescue Journey training decks.',
  },
];

export function buildStarSaviorHubJsonLd(opts: {
  title: string;
  description: string;
  path: string;
  breadcrumbLabel: string;
  image: string;
  schemaType?: 'Article' | 'CollectionPage';
  topCharacters?: CharacterEntity[];
  topArcana?: ArcanaEntity[];
  faqs?: ReadonlyArray<{ q: string; a: string }>;
}): Record<string, unknown> {
  const url = resolveAbsoluteUrl(opts.path);
  const graph: Array<Record<string, unknown>> = [
    buildPublisherReference(),
    buildBreadcrumbNode([
      { name: 'Ascalon.fun Home', path: '/' },
      { name: 'Star Savior Wiki', path: '/starsavior' },
      { name: opts.breadcrumbLabel, path: opts.path },
    ]),
    {
      '@type': opts.schemaType || 'Article',
      '@id': `${url}#primary`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      headline: opts.title,
      name: opts.title,
      description: truncateMetaDescription(opts.description, 220),
      url,
      image: [resolveAbsoluteUrl(opts.image)],
      inLanguage: 'en',
      datePublished: SITE_LASTMOD_ISO,
      dateModified: SITE_LASTMOD_ISO,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      about: { '@id': `${SITE_URL}/starsavior#videogame` },
    },
  ];

  if (opts.topCharacters && opts.topCharacters.length > 0) {
    graph.push({
      '@type': 'ItemList',
      name: `${opts.breadcrumbLabel} — Top Ranked Saviors`,
      numberOfItems: opts.topCharacters.length,
      itemListElement: opts.topCharacters.slice(0, 15).map((c, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${c.name} (${c.rarity} ${c.element} ${c.role})`,
        url: `${SITE_URL}/starsavior/characters/${c.slug}`,
      })),
    });
  }

  if (opts.topArcana && opts.topArcana.length > 0) {
    graph.push({
      '@type': 'ItemList',
      name: `${opts.breadcrumbLabel} — Top SSR Arcana Cards`,
      numberOfItems: opts.topArcana.length,
      itemListElement: opts.topArcana.slice(0, 15).map((a, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${a.name} (${a.rarity} ${a.staticData?.statTag || 'Arcana'})`,
        url: `${SITE_URL}/starsavior/arcana#${a.slug}`,
      })),
    });
  }

  if (opts.faqs && opts.faqs.length > 0) {
    graph.push(buildFaqNode(`${url}#faq`, opts.faqs));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildCharacterMetadata(character: CharacterEntity): Metadata {
  const displayTier = character.staticData?.appMediaTier || character.overallTier;
  const rerollTier = character.staticData?.appMediaRerollTier || character.rerollTier;
  const cv = character.staticData?.profile?.cv;
  const cvFragment = cv ? `, CV: ${cv}` : '';
  const description = `${character.name} (${character.rarity} ${character.element} ${character.role}${cvFragment}) build in Star Savior: ${displayTier} Overall / ${rerollTier} Reroll tier, best PvE & PvP gear sets, Rescue Journey Arcana deck, skills & Lv.200 stats.`;
  const ogImage = character.staticData?.illustUrl || character.imageUrl;

  return buildPageMetadata({
    title: `${character.name} Build, Tier & Best Arcana — Star Savior Wiki`,
    description,
    path: `/starsavior/characters/${character.slug}`,
    ogImage,
    ogImageAlt: `${character.name} (${character.rarity} ${character.element} ${character.role}) — Star Savior`,
    type: 'article',
    keywords: [
      character.name,
      `${character.name} Star Savior`,
      `${character.name} build`,
      `${character.name} best Arcana`,
      'Star Savior tier list',
      'Star Savior characters',
    ],
  });
}

export function buildCharacterJsonLd(character: CharacterEntity): Record<string, unknown> {
  const path = `/starsavior/characters/${character.slug}`;
  const url = resolveAbsoluteUrl(path);
  const displayTier = character.staticData?.appMediaTier || character.overallTier;
  const rerollTier = character.staticData?.appMediaRerollTier || character.rerollTier;
  const image = resolveAbsoluteUrl(character.staticData?.illustUrl || character.imageUrl);

  const properties: Array<Record<string, unknown>> = [
    { '@type': 'PropertyValue', name: 'Rarity', value: character.rarity },
    { '@type': 'PropertyValue', name: 'Attribute', value: character.element },
    { '@type': 'PropertyValue', name: 'Class', value: character.role },
    { '@type': 'PropertyValue', name: 'Overall Tier', value: displayTier },
    { '@type': 'PropertyValue', name: 'Reroll Tier', value: rerollTier },
    { '@type': 'PropertyValue', name: 'Lv.200 ATK', value: character.baseStats.atk },
    { '@type': 'PropertyValue', name: 'Lv.200 HP', value: character.baseStats.hp },
    { '@type': 'PropertyValue', name: 'Lv.200 DEF', value: character.baseStats.def },
    { '@type': 'PropertyValue', name: 'Lv.200 SPD', value: character.baseStats.spd },
  ];

  if (character.staticData?.profile?.cv) {
    properties.push({
      '@type': 'PropertyValue',
      name: 'Voice Actor (CV)',
      value: character.staticData.profile.cv,
    });
  }

  const topArcanaNames =
    character.bestArcanaSlugs.length > 0
      ? character.bestArcanaSlugs.slice(0, 3).map((s) => s.replace(/-/g, ' ')).join(', ')
      : 'role-matched Power & Endurance SSR Arcana cards';

  const characterFaqs: ReadonlyArray<{ q: string; a: string }> = [
    {
      q: `What tier is ${character.name} in Star Savior?`,
      a: `${character.name} (${character.rarity} ${character.element} ${character.role}) is ranked ${displayTier} Tier Overall and ${rerollTier} Tier for Reroll in Star Savior Patch v2.4.`,
    },
    {
      q: `What are ${character.name}'s max Lv.200 stats in Star Savior?`,
      a: `At Lv.200, ${character.name} has ${character.baseStats.atk} ATK, ${character.baseStats.hp} HP, ${character.baseStats.def} DEF, and ${character.baseStats.spd} SPD.`,
    },
    {
      q: `What are the best Arcana cards and build priority for ${character.name}?`,
      a: `Top recommended Arcana synergies for ${character.name} include ${topArcanaNames}${character.recommendedDupes ? `, with recommended Limit Break investment at ${character.recommendedDupes}` : ''}.`,
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      buildBreadcrumbNode([
        { name: 'Ascalon.fun Home', path: '/' },
        { name: 'Star Savior Wiki', path: '/starsavior' },
        { name: 'All 59 Characters', path: '/starsavior/characters' },
        { name: character.name, path },
      ]),
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        headline: `${character.name} Build, Skills, Best Arcana & Tier Evaluation — Star Savior`,
        description: truncateMetaDescription(character.summary, 220),
        url,
        image: [image],
        inLanguage: 'en',
        datePublished: SITE_LASTMOD_ISO,
        dateModified: SITE_LASTMOD_ISO,
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        about: {
          '@type': 'Person',
          '@id': `${url}#character`,
          name: character.name,
          ...(character.title ? { alternateName: [character.title] } : {}),
          description: character.summary,
          image,
          additionalProperty: properties,
        },
        isPartOf: { '@id': `${SITE_URL}/starsavior#videogame` },
      },
      buildFaqNode(`${url}#faq`, characterFaqs),
    ],
  };
}

export function buildGuideMetadata(guide: StarSaviorGuideArticle): Metadata {
  const hasGamePrefix = /star\s*savior/i.test(guide.title);
  const cleanTitle = hasGamePrefix
    ? `${guide.title} — Strategy Wiki`
    : `${guide.title} — Star Savior Wiki`;
  const ogImage =
    guide.eyecatchSrc || guide.buttonBannerSrc || '/banners/starsavior/eyecatch/rank_chars.webp';

  return buildPageMetadata({
    title: cleanTitle,
    description: guide.lead,
    path: `/starsavior/guides/${guide.slug}`,
    ogImage,
    ogImageAlt: guide.title,
    type: 'article',
    noIndex: !isGuideIndexable(guide),
    keywords: [
      guide.title,
      'Star Savior',
      `Star Savior ${guide.category}`,
      'Star Savior guide',
    ],
  });
}

export function buildGuideJsonLd(guide: StarSaviorGuideArticle): Record<string, unknown> {
  const path = `/starsavior/guides/${guide.slug}`;
  const url = resolveAbsoluteUrl(path);
  const image = resolveAbsoluteUrl(
    guide.eyecatchSrc || guide.buttonBannerSrc || '/banners/starsavior/eyecatch/rank_chars.webp'
  );

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      buildBreadcrumbNode([
        { name: 'Ascalon.fun Home', path: '/' },
        { name: 'Star Savior Wiki', path: '/starsavior' },
        { name: guide.title, path },
      ]),
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        headline: guide.title,
        articleSection: guide.category,
        description: truncateMetaDescription(guide.lead, 220),
        url,
        image: [image],
        inLanguage: 'en',
        datePublished: SITE_LASTMOD_ISO,
        dateModified: SITE_LASTMOD_ISO,
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        about: { '@id': `${SITE_URL}/starsavior#videogame` },
      },
    ],
  };
}

/* ============================================================================
 * Silver Palace Pre-Launch Wiki SEO & Schema.org JSON-LD Builders
 * ============================================================================ */

export const SILVER_PALACE_PORTAL_FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: 'When is the Silver Palace global release date?',
    a: 'Silver Palace launches simultaneously worldwide on December 14, 2026 across PC (Official Launcher & Epic Games Store), PlayStation 5, iOS, and Android.',
  },
  {
    q: 'How does the Silver Palace gacha pity system (Revelations) work?',
    a: 'In the Dichotomy Closed Beta test, featured Character Revelation banners had a 0.8% base 5-Star drop rate (approx. 1.8% consolidated) with a 100-pull hard ceiling and a guaranteed 4-Star every 10 pulls. Motive weapon banners used an 80-pull ceiling with a 50/50 rule.',
  },
  {
    q: 'What are the Silver Palace pre-registration rewards?',
    a: 'Passing 15M and 20M global pre-registrations unlocked Ounce x80,000 and The Science of All Things: Volume III x10. Higher goals up to 35M and 5M social followers unlock a free 4-Star Character plus up to 20 Simulation Shots.',
  },
  {
    q: 'How do Parry and Dodge prompts differ in Silver Palace combat?',
    a: 'Yellow Circle prompts signal parriable enemy strikes that trigger deflect counters and surge enemy Stun gauges, whereas Red Circle prompts signal unparriable attacks requiring a timed Perfect Dodge.',
  },
];

export function buildSilverPalacePortalJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      {
        '@type': 'VideoGame',
        '@id': `${SITE_URL}/silver-palace#videogame`,
        name: 'Silver Palace',
        alternateName: ['白銀の城'],
        description:
          'Unreal Engine 5 Victorian detective open-world action RPG set in Silvernia, featuring zero-cooldown 4-unit switching, parry-counter combat, Mind Lens deductions, and simultaneous December 14, 2026 global release.',
        genre: ['Open-World Action RPG', 'Detective Adventure RPG', 'Gacha RPG'],
        gamePlatform: ['PC', 'PlayStation 5', 'iOS', 'Android'],
        operatingSystem: 'Windows, PlayStation 5, iOS, Android',
        applicationCategory: 'GameApplication',
        datePublished: '2026-12-14',
        image: resolveAbsoluteUrl('/banners/silver-palace/hero_silvernia.webp'),
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          availability: 'https://schema.org/PreOrder',
        },
      },
      buildBreadcrumbNode([
        { name: 'Ascalon.fun Home', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
      ]),
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/silver-palace#faq`,
        mainEntity: SILVER_PALACE_PORTAL_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildSilverPalaceHubJsonLd(input: {
  title: string;
  description: string;
  path: string;
  breadcrumbLabel: string;
  image: string;
}): Record<string, unknown> {
  const url = resolveAbsoluteUrl(input.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      buildBreadcrumbNode([
        { name: 'Ascalon.fun Home', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: input.breadcrumbLabel, path: input.path },
      ]),
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: input.title,
        description: truncateMetaDescription(input.description, 220),
        primaryImageOfPage: resolveAbsoluteUrl(input.image),
        inLanguage: 'en',
        dateModified: SITE_LASTMOD_ISO,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/silver-palace#videogame` },
      },
    ],
  };
}

export function buildSilverPalaceCharacterMetadata(
  character: SilverPalaceCharacterEntity
): Metadata {
  const title = `${character.name} Build & Role — ${character.rarity} ${character.element} (${character.role}) | Silver Palace`;
  return buildPageMetadata({
    title,
    absoluteTitle: true,
    description: `${character.name} (${character.codenameOrTitle}) in Silver Palace: ${character.rarity} ${character.element} ${character.role} for ${character.faction}. ${character.summary}`,
    path: `/silver-palace/characters/${character.slug}`,
    ogImage: '/banners/silver-palace/combat_parry.webp',
    ogImageAlt: `${character.name} Silver Palace Character Guide`,
    type: 'article',
    keywords: [
      `Silver Palace ${character.name}`,
      `${character.name} build`,
      `Silver Palace ${character.element}`,
      `Silver Palace ${character.role}`,
    ],
  });
}

export function buildSilverPalaceCharacterJsonLd(
  character: SilverPalaceCharacterEntity
): Record<string, unknown> {
  const path = `/silver-palace/characters/${character.slug}`;
  const url = resolveAbsoluteUrl(path);
  const image = resolveAbsoluteUrl('/banners/silver-palace/combat_parry.webp');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildPublisherReference(),
      buildBreadcrumbNode([
        { name: 'Ascalon.fun Home', path: '/' },
        { name: 'Silver Palace Wiki', path: '/silver-palace' },
        { name: 'Characters (14)', path: '/silver-palace/characters' },
        { name: character.name, path },
      ]),
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': url },
        headline: `${character.name} — ${character.rarity} ${character.element} ${character.role} (Silver Palace)`,
        description: truncateMetaDescription(character.summary, 220),
        url,
        image: [image],
        inLanguage: 'en',
        datePublished: SITE_LASTMOD_ISO,
        dateModified: SITE_LASTMOD_ISO,
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        about: {
          '@type': 'Person',
          name: character.name,
          description: character.summary,
          additionalProperty: [
            { '@type': 'PropertyValue', name: 'Rarity', value: character.rarity },
            { '@type': 'PropertyValue', name: 'Reactor Attribute', value: character.element },
            { '@type': 'PropertyValue', name: 'Combat Style', value: character.role },
            { '@type': 'PropertyValue', name: 'Faction', value: character.faction },
            { '@type': 'PropertyValue', name: 'Status', value: character.verifiedPhase },
          ],
        },
        isPartOf: { '@id': `${SITE_URL}/silver-palace#videogame` },
      },
    ],
  };
}
