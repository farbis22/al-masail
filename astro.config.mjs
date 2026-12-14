import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Al-Masail',
      description: 'কুরআন ও সহীহ সুন্নাহর দলীলসহ দৈনন্দিন জীবনের ইসলামিক মাসআলা ও সমাধান।',
      credits: false,
      customCss: ['./src/styles/custom.css'],
      components: {
        ThemeProvider: './src/components/ForceLightTheme.astro',
        ThemeSelect: './src/components/EmptyComponent.astro',
      },
      head: [
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.googleapis.com',
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'preconnect',
            href: 'https://fonts.gstatic.com',
            crossorigin: true,
          },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Hind+Siliguri:wght@400;500;600;700&display=swap',
          },
        },
      ],
      sidebar: [
        {
          label: 'শুরু করুন',
          items: [
            { label: 'ভূমিকা ও ব্যবহারবিধি', slug: 'index' },
          ],
        },
        {
          label: 'ইবাদত (Ibadah)',
          items: [{ autogenerate: { directory: 'ibadah' } }],
        },
        {
          label: 'লেনদেন ও কর্মজীবন (Muamalat)',
          items: [{ autogenerate: { directory: 'muamalat' } }],
        },
        {
          label: 'পরিবার ও সমাজ (Family & Social)',
          items: [{ autogenerate: { directory: 'family' } }],
        },
        {
          label: 'আধুনিক ও ডিজিটাল জীবন (Modern Life)',
          items: [{ autogenerate: { directory: 'modern' } }],
        },
      ],
    }),
  ],
});
