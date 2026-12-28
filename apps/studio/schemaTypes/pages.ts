import { defineArrayMember, defineField, defineType } from 'sanity'

import {
  faqsField,
  groups,
  headlineField,
  heroImageField,
  itemsField,
  paragraphField,
  seoField,
  stringField,
} from './shared'

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  groups,
  fields: [
    headlineField('heroHeadline'),
    heroImageField(),
    stringField(
      'introHeading',
      'Intro label',
      'The small label beside the first paragraph, e.g. "Smile Tile".'
    ),
    paragraphField('introText', 'Intro text', 'The first paragraph under the top photo.'),
    stringField(
      'materialsHeading',
      'Materials label',
      'The small label beside the materials paragraph.'
    ),
    paragraphField('materialsText', 'Materials text', 'The paragraph before the shower layers.'),
    seoField(),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
})

export const servicePage = defineType({
  name: 'servicePage',
  title: 'Service page',
  type: 'document',
  groups,
  fields: [
    defineField({
      name: 'title',
      title: 'Service',
      type: 'string',
      group: 'hero',
      readOnly: true,
      description: 'Which service page this is. Set by Smile Tile’s developer.',
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      group: 'hero',
      readOnly: true,
      hidden: true,
    }),
    headlineField(),
    heroImageField(),
    paragraphField('intro', 'Intro text', 'The first paragraph under the top photo.'),
    itemsField(
      'features',
      'What we build',
      'The cards under the intro. Each opens a panel with its text.'
    ),
    itemsField('process', 'How the job runs', 'The steps from first visit to final walkthrough.'),
    itemsField('materials', 'Materials', 'The materials list.'),
    faqsField(),
    seoField(),
  ],
  preview: { select: { title: 'title' } },
})

export const stainedGlassPage = defineType({
  name: 'stainedGlassPage',
  title: 'Stained glass page',
  type: 'document',
  groups,
  fields: [
    headlineField(),
    heroImageField(),
    paragraphField('intro', 'Intro text', 'The first paragraph under the top photo.'),
    defineField({
      name: 'whatWeMake',
      title: 'What we make',
      type: 'array',
      group: 'content',
      description:
        'The list under "What we make". Drag to reorder. If this list is empty the site keeps its current list.',
      of: [defineArrayMember({ type: 'titledText' })],
    }),
    paragraphField(
      'studiesNote',
      'Design studies note',
      'The note above the design study cards. Keep saying they are not installed jobs.'
    ),
    defineField({
      name: 'howItIsMade',
      title: 'How a panel is made (steps)',
      type: 'array',
      group: 'content',
      description: 'One line per step. If this list is empty the site keeps its current steps.',
      of: [defineArrayMember({ type: 'string' })],
    }),
    paragraphField(
      'projectsText',
      'Projects text',
      'The paragraph that links to the projects page.'
    ),
    faqsField(),
    seoField(),
  ],
  preview: { prepare: () => ({ title: 'Stained glass page' }) },
})

const sectionField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    group: 'content',
    description:
      'The heading and paragraph above this group of photos. Leave empty to keep the current words.',
    options: { collapsible: true, collapsed: false },
    fields: [
      defineField({ name: 'title', title: 'Heading', type: 'string' }),
      defineField({ name: 'text', title: 'Text', type: 'text', rows: 3 }),
    ],
  })

export const projectsPage = defineType({
  name: 'projectsPage',
  title: 'Projects page',
  type: 'document',
  groups,
  fields: [
    headlineField(),
    heroImageField(),
    paragraphField('intro', 'Intro text', 'The line under the top photo.'),
    sectionField('oakridge', 'Oakridge section'),
    sectionField('blackBath', 'Black veined bath section'),
    sectionField('gallery', 'More work section'),
    seoField(),
  ],
  preview: { prepare: () => ({ title: 'Projects page' }) },
})

export const contactPage = defineType({
  name: 'contactPage',
  title: 'Contact page',
  type: 'document',
  groups,
  fields: [
    headlineField(),
    heroImageField(),
    paragraphField('intro', 'Intro text', 'The line above the quote form.'),
    seoField(),
  ],
  preview: { prepare: () => ({ title: 'Contact page' }) },
})
