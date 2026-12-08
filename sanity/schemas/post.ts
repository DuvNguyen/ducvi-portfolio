import { defineField, defineType } from 'sanity'
import { ArticleContentInput } from '../components/ArticleContentInput'

export default defineType({
  name: 'post',
  title: 'Blog Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().error('Title is required'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required().error('Slug is required'),
    }),
    defineField({
      name: 'language',
      title: 'Language',
      type: 'string',
      initialValue: 'en',
      options: { list: [{ title: 'English', value: 'en' }, { title: 'Tiếng Việt', value: 'vi' }] },
    }),
    defineField({
      name: 'translationOf',
      title: 'English source article',
      type: 'reference',
      to: [{ type: 'post' }],
      hidden: ({ document }) => document?.language !== 'vi',
      options: { filter: 'coalesce(language, "en") == "en"' },
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt / Summary',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(250),
    }),
    defineField({
      name: 'readingTime',
      title: 'Reading Time (e.g. 6 min read)',
      type: 'string',
      initialValue: '5 min read',
    }),
    defineField({
      name: 'tags',
      title: 'Tags / Topics',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({
      name: 'content',
      title: 'Article Content',
      type: 'text',
      rows: 20,
      components: { input: ArticleContentInput },
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'publishedAt',
      media: 'mainImage',
    },
    prepare({ title, subtitle, media }) {
      const dateStr = subtitle ? new Date(subtitle).toLocaleDateString() : 'Draft'
      return {
        title: title || 'Untitled Post',
        subtitle: dateStr,
        media,
      }
    },
  },
})
