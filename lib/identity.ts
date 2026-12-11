import { siteUrl } from '@/i18n/metadata'

export const personName = 'Nguyễn Đức Vĩ'
export const personId = new URL('/#person', siteUrl).href

export const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': personId,
  name: personName,
  alternateName: ['Vi Nguyen', 'duvnguyen', 'Nguyen Duc Vi'],
  jobTitle: 'Software Engineer',
  url: new URL('/about', siteUrl).href,
  image: new URL('/assets/png/avatar.png', siteUrl).href,
  sameAs: [
    'https://github.com/DuvNguyen',
    'https://linkedin.com/in/nducviinformation/',
  ],
}

export const personAuthor = {
  '@type': person['@type'],
  '@id': personId,
  name: personName,
  url: person.url,
}
