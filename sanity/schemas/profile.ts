import { defineArrayMember, defineField, defineType } from 'sanity'

export default defineType({
  name: 'profile',
  title: 'Profile & Site Content',
  type: 'document',
  fields: [
    defineField({ name: 'heroBioVi', title: 'Hero bio (Tiếng Việt)', type: 'text' }),
    defineField({
      name: 'vietnamese',
      title: 'Vietnamese profile copy',
      type: 'object',
      fields: [
        defineField({ name: 'headline', title: 'Headline', type: 'string' }),
        defineField({ name: 'statusText', title: 'Availability badge', type: 'string' }),
        defineField({ name: 'roleTitle', title: 'Role title', type: 'string' }),
        defineField({ name: 'location', title: 'Location', type: 'string' }),
        defineField({ name: 'availability', title: 'Availability', type: 'string' }),
        defineField({ name: 'heroHeadline', title: 'Hero headline', type: 'string' }),
        defineField({ name: 'portraitGreeting', title: 'Portrait greeting', type: 'string' }),
        defineField({ name: 'aboutSubtitle', title: 'About subtitle', type: 'text' }),
        defineField({ name: 'capabilitiesHeading', title: 'Capabilities heading', type: 'string' }),
        defineField({ name: 'contactHeading', title: 'Contact heading', type: 'string' }),
        defineField({ name: 'contactSubtitle', title: 'Contact subtitle', type: 'text' }),
        defineField({ name: 'aboutParagraphs', title: 'About paragraphs', type: 'array', of: [{ type: 'text' }] }),
        defineField({
          name: 'capabilities',
          title: 'Capabilities',
          type: 'array',
          of: [defineArrayMember({
            type: 'object',
            fields: [
              defineField({ name: 'sourceTitle', title: 'English title', type: 'string', validation: (rule) => rule.required() }),
              defineField({ name: 'title', title: 'Vietnamese title', type: 'string', validation: (rule) => rule.required() }),
              defineField({ name: 'description', title: 'Vietnamese description', type: 'text', validation: (rule) => rule.required() }),
            ],
          })],
        }),
        defineField({
          name: 'skills',
          title: 'Skills',
          type: 'array',
          of: [defineArrayMember({
            type: 'object',
            fields: [
              defineField({ name: 'name', title: 'Skill name', type: 'string', validation: (rule) => rule.required() }),
              defineField({ name: 'yearsOrLevel', title: 'Vietnamese proficiency', type: 'string' }),
              defineField({ name: 'experience', title: 'Vietnamese experience', type: 'text' }),
              defineField({ name: 'highlights', title: 'Vietnamese highlights', type: 'array', of: [{ type: 'string' }] }),
            ],
          })],
        }),
      ],
    }),
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      initialValue: 'Vi Nguyen',
    }),
    defineField({
      name: 'statusText',
      title: 'Status Tag',
      type: 'string',
      description: 'e.g. "Available for Opportunities"',
      initialValue: 'Available for Opportunities',
    }),
    defineField({
      name: 'roleTitle',
      title: 'Target Role / Title',
      type: 'string',
      description: 'e.g. "Backend & Software Engineer"',
      initialValue: 'Backend & Software Engineer',
    }),
    defineField({
      name: 'location',
      title: 'Location & Work Preference',
      type: 'string',
      description: 'e.g. "Ho Chi Minh City, Vietnam (Open to Remote)"',
      initialValue: 'Ho Chi Minh City, Vietnam (Open to Remote / Relocation)',
    }),
    defineField({
      name: 'availability',
      title: 'Availability Status',
      type: 'string',
      description: 'e.g. "Available Immediately • Full-Time"',
      initialValue: 'Available Immediately • Full-Time',
    }),
    defineField({
      name: 'heroHeadline',
      title: 'Hero Headline',
      type: 'string',
      description: 'Main heading on the homepage banner',
      initialValue: 'Building digital products, robust backends, and scalable systems.',
    }),
    defineField({
      name: 'heroBio',
      title: 'Hero Short Bio',
      type: 'text',
      rows: 3,
      initialValue:
        'Final-year Information Technology student skilled in fullstack web development. I enjoy building clean, functional applications using modern frameworks and always eager to learn and improve with every project.',
    }),
    defineField({
      name: 'portraitGreeting',
      title: 'Portrait Greeting',
      type: 'string',
      description: 'Shown above your portrait when a visitor clicks it. Leave blank to use the default greeting.',
      validation: (Rule) => Rule.max(100),
    }),
    defineField({
      name: 'capabilitiesHeading',
      title: 'Capabilities Section Heading',
      type: 'string',
      initialValue: 'Collaborate with engineering teams to build impactful systems.',
    }),
    defineField({
      name: 'capabilities',
      title: 'Core Capabilities (4 Pillars)',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'description', title: 'Description', type: 'text', rows: 2 },
          ],
        },
      ],
    }),
    defineField({
      name: 'aboutSubtitle',
      title: 'About Subtitle',
      type: 'string',
      initialValue:
        'I enjoy learning about software development and applying what I know through personal and academic projects.',
    }),
    defineField({
      name: 'aboutParagraphs',
      title: 'About Details Paragraphs',
      type: 'array',
      of: [{ type: 'text' }],
    }),
    defineField({
      name: 'skills',
      title: 'Core Technical Competencies & Experience',
      description:
        'List of technologies and your practical experience with each. Clicking any skill in the portfolio opens an interactive modal with this experience.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'skillItem',
          title: 'Competency & Experience',
          fields: [
            defineField({
              name: 'name',
              title: 'Technology Name',
              type: 'string',
              description: 'e.g. NestJS, Spring Boot, PostgreSQL, Docker',
              validation: (Rule) => Rule.required().error('Technology name is required'),
            }),
            defineField({
              name: 'yearsOrLevel',
              title: 'Proficiency / Experience Level',
              description: 'e.g. "Proficient • Core Backend", "2+ years", "Academic & Solo Projects"',
              type: 'string',
            }),
            defineField({
              name: 'experience',
              title: 'Experience Details',
              description:
                'Describe what you built, architecture decisions, libraries used, or key achievements.',
              type: 'text',
              rows: 4,
            }),
            defineField({
              name: 'highlights',
              title: 'Key Highlights / Projects (Optional tags)',
              description: 'e.g. StudyMate LMS, VietSneaker, Microservices, RBAC',
              type: 'array',
              of: [{ type: 'string' }],
              options: {
                layout: 'tags',
              },
            }),
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'experience',
              level: 'yearsOrLevel',
            },
            prepare({ title, subtitle, level }) {
              return {
                title: title || 'Untitled Skill',
                subtitle: level ? `[${level}] ${subtitle || ''}` : subtitle || 'No experience details yet',
              }
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'marqueeSkills',
      title: 'Marquee Running Skills',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'contactHeading',
      title: 'Contact Section Heading',
      type: 'string',
      initialValue: 'Tell me about your next project or role',
    }),
    defineField({
      name: 'contactSubtitle',
      title: 'Contact Section Subtitle / Note',
      type: 'text',
      rows: 2,
      initialValue:
        'Currently open to Backend and Full-Stack Developer opportunities. Feel free to reach out directly to discuss how I can contribute.',
    }),
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      initialValue: 'nducvi.information@gmail.com',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links & Profiles',
      description:
        'Add, reorder, or customize social profiles (e.g. LinkedIn, GitHub, X, LeetCode, Facebook, Telegram) with platform name and URL link',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialItem',
          title: 'Social Link',
          fields: [
            defineField({
              name: 'name',
              title: 'Platform Name',
              type: 'string',
              description: 'e.g. LinkedIn, GitHub, X (Twitter), LeetCode, Facebook',
              validation: (Rule) => Rule.required().error('Platform name is required'),
            }),
            defineField({
              name: 'url',
              title: 'Profile URL',
              type: 'url',
              description: 'https://...',
              validation: (Rule) =>
                Rule.required().uri({
                  scheme: ['http', 'https', 'mailto'],
                }),
            }),
          ],
          preview: {
            select: {
              title: 'name',
              subtitle: 'url',
            },
          },
        }),
      ],
      initialValue: [
        {
          _key: 'linkedin',
          name: 'LinkedIn',
          url: 'https://linkedin.com/in/nducviinformation/',
        },
        {
          _key: 'github',
          name: 'GitHub',
          url: 'https://github.com/DuvNguyen',
        },
      ],
    }),
    defineField({
      name: 'cvFile',
      title: 'CV PDF File',
      type: 'file',
    }),
  ],
})
