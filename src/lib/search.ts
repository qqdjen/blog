import { BLOG_DESCRIPTION, EXPERIENCE_DESCRIPTION, SITE_DESCRIPTION, TAGS_DESCRIPTION } from '@/lib/site';

export type SearchEntry = {
  title: string;
  description: string;
  tags: string[];
  body: string;
  url: string;
};

export const PAGE_SEARCH_ENTRIES: SearchEntry[] = [
  {
    title: 'Home',
    description: SITE_DESCRIPTION,
    tags: [],
    body: 'Be an explorer, a pioneer, not a caretaker. Personal site, blog, and investing book.',
    url: '/',
  },
  {
    title: 'Blog',
    description: BLOG_DESCRIPTION,
    tags: [],
    body: 'All blog posts.',
    url: '/blog/',
  },
  {
    title: 'Tags',
    description: TAGS_DESCRIPTION,
    tags: [],
    body: 'Browse blog posts by tag.',
    url: '/tags/',
  },
  {
    title: 'About',
    description: EXPERIENCE_DESCRIPTION,
    tags: ['career', 'resume', 'work', 'about'],
    body: EXPERIENCE_DESCRIPTION,
    url: '/about/',
  },
];
