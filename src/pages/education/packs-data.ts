import type { Lecture } from './lecture';

/** When the packs are on sale. Empty PACKS to take the whole block down. */
export const PACKS_DATES = 'С 29 ДЕКАБРЯ ПО 1 ЯНВАРЯ';

export const PACKS: Lecture[] = [
  {
    id: 11,
    description:
      'подарок для тех, кто работает с историями или мечтает создать собственный мир. внутри: оценка и оформление идей, сюжетные структуры, все о создании мира, упражнения и большой список что почитать/посмотреть по сторителлингу',
    price: '4500 Р',
    coverImage: '/education/pack-story.webp',
    buyLink: 'https://app.lava.top/products/0bc826f6-a8cf-49a4-b2e7-d02dd2072efa',
    images: [
      '/education/pack-story-0.webp',
      '/education/pack-story-1.webp',
      '/education/pack-story-2.webp',
      '/education/pack-story-3.webp',
      '/education/pack-story-4.webp',
      '/education/pack-story-5.webp',
    ],
    pack: { theme: 'story', title: 'для истории', regularPrice: '7469 Р' },
  },
  {
    id: 12,
    description:
      'подарок для тех, кто наконец-то хочет вести свой блог или пока боится проявляться в соц.сетях. внутри методика создания персонажей (и для себя, и для книги) и то, как работают личные бренды без манипуляций и клише.',
    price: '2900 Р',
    coverImage: '/education/pack-blog.webp',
    buyLink: 'https://app.lava.top/products/9fd35ef7-e03a-4cef-bb17-8db9accf75a8',
    images: [
      '/education/pack-blog-0.webp',
      '/education/pack-blog-1.webp',
      '/education/pack-blog-2.webp',
      '/education/pack-blog-3.webp',
      '/education/pack-blog-4.webp',
      '/education/pack-blog-5.webp',
    ],
    pack: { theme: 'blog', title: 'для блога', regularPrice: '4580 Р' },
  },
  {
    id: 13,
    description:
      'все мои лекции и соурсбук в одном наборе! есть все для креативной работы: будь это маркетинг, контент, книги, фильмы или видеоигры. всего 5 ч 40 мин лекций и соурсбук. набор только на Новый год',
    price: '8900 Р',
    coverImage: '/education/pack-all_in_one.webp',
    buyLink: 'https://app.lava.top/products/4125d812-4c88-485b-a678-3893e12931a5',
    images: [
      '/education/pack-all_in_one-0.webp',
      '/education/pack-all_in_one-1.webp',
      '/education/pack-all_in_one-2.webp',
      '/education/pack-all_in_one-3.webp',
      '/education/pack-all_in_one-4.webp',
      '/education/pack-all_in_one-5.webp',
      '/education/pack-all_in_one-6.webp',
      '/education/pack-all_in_one-7.webp',
      '/education/pack-all_in_one-8.webp',
    ],
    pack: { theme: 'all_in_one', title: 'всё и сразу', regularPrice: '14639 Р' },
  },
];
