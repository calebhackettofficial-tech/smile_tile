import { defineArrayMember, defineField, defineType } from 'sanity'

/*
 * Every field is optional. A field left empty keeps the words or photo already on the site,
 * so clearing a field is a safe way to go back to the original.
 */

const KEEP = 'Leave empty to keep what the site shows now.'

export const seo = defineType({
  name: 'seo',
  title: 'Google listing',
  type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'title',
      title: 'Page title',
      type: 'string',
      description: `Shown in the browser tab and as the blue link on Google. Aim for under 60 characters. ${KEEP}`,
      validation: (rule) =>
        rule.max(70).warning('Google cuts titles longer than about 60 characters.'),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: `The grey text under the link on Google. Aim for under 155 characters. ${KEEP}`,
      validation: (rule) =>
        rule.max(170).warning('Google cuts descriptions longer than about 155 characters.'),
    }),
  ],
})

export const titledText = defineType({
  name: 'titledText',
  title: 'Item',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'text' } },
})

export const faq = defineType({
  name: 'faq',
  title: 'Question',
  type: 'object',
  fields: [
    defineField({
      name: 'q',
      title: 'Question',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'a',
      title: 'Answer',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: 'q', subtitle: 'a' } },
})

/* ---------------------------------------------------------------- field builders */

export const seoField = () =>
  defineField({ name: 'seo', title: 'Google listing', type: 'seo', group: 'seo' })

export const headlineField = (name = 'headline', title = 'Big headline') =>
  defineField({
    name,
    title,
    type: 'string',
    group: 'hero',
    description: `The large words over the top photo. Put *asterisks* around words to show them in grey, e.g. "Start your project *with Smile Tile*". ${KEEP}`,
  })

export const heroImageField = () =>
  defineField({
    name: 'heroImage',
    title: 'Top photo',
    type: 'image',
    group: 'hero',
    description: `Replaces the big photo at the top of the page. Use a wide photo (at least 2000 px across). Click the crop icon to choose the part that must stay in view. ${KEEP}`,
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        title: 'Describe the photo',
        type: 'string',
        description:
          'For people using screen readers and for Google, e.g. "Walk-in shower with a stained glass panel".',
        validation: (rule) =>
          rule.custom((alt, context) => {
            const parent = context.parent as { asset?: unknown } | undefined
            return parent?.asset && !alt ? 'Describe the photo in a few words.' : true
          }),
      }),
    ],
  })

export const paragraphField = (name: string, title: string, description = '', group = 'content') =>
  defineField({
    name,
    title,
    type: 'text',
    rows: 4,
    group,
    description:
      `${description}${description ? ' ' : ''}A blank line starts a new paragraph. ${KEEP}`.trim(),
  })

export const stringField = (name: string, title: string, description = '', group = 'content') =>
  defineField({
    name,
    title,
    type: 'string',
    group,
    description: `${description}${description ? ' ' : ''}${KEEP}`,
  })

export const itemsField = (name: string, title: string, description: string, group = 'content') =>
  defineField({
    name,
    title,
    type: 'array',
    group,
    description: `${description} Drag to reorder. If this list is empty the site keeps its current list.`,
    of: [defineArrayMember({ type: 'titledText' })],
  })

export const faqsField = (group = 'content') =>
  defineField({
    name: 'faqs',
    title: 'Questions and answers',
    type: 'array',
    group,
    description:
      'Also sent to Google as FAQ data. If this list is empty the site keeps its current questions.',
    of: [defineArrayMember({ type: 'faq' })],
  })

export const groups = [
  { name: 'hero', title: 'Top of page', default: true },
  { name: 'content', title: 'Page text' },
  { name: 'seo', title: 'Google listing' },
]
