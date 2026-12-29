import { defineArrayMember, defineField, defineType } from 'sanity'

import { PhotosInput } from '../components/PhotosInput'

/*
 * The two forms the crew fills in, often from a phone: a finished project and a blog post.
 * The top fields are all that is needed. Everything under "Extras" is optional and filled in by the
 * site when left empty (apps/website_marketing/content/projects/cms-projects.ts and content/pages/cms-posts.ts).
 */

/** Values are the service slugs in apps/website_marketing/lib/site.ts SERVICES. */
const JOB_TYPES = [
  { title: 'Tile shower', value: 'custom-tile-showers' },
  { title: 'Bathroom remodel', value: 'bathroom-remodeling' },
  { title: 'Stained glass or tile art', value: 'stained-glass-and-tile-art' },
  { title: 'Backsplash', value: 'backsplash-installation' },
  { title: 'Kitchen remodel', value: 'kitchen-remodeling' },
  // Not a service. The posting page (/post) asks what the job was and fills in the title.
  { title: 'Other (give it a title under Extras)', value: 'other' },
]

/** Values are the town slugs in apps/website_marketing/lib/site.ts CITIES. */
const TOWNS = [
  { title: 'Coburg', value: 'coburg-or' },
  { title: 'Cottage Grove', value: 'cottage-grove-or' },
  { title: 'Creswell', value: 'creswell-or' },
  { title: 'Eugene', value: 'eugene-or' },
  { title: 'Junction City', value: 'junction-city-or' },
  { title: 'Lowell', value: 'lowell-or' },
  { title: 'Springfield', value: 'springfield-or' },
  { title: 'Veneta', value: 'veneta-or' },
  { title: 'Somewhere else in Lane County', value: 'lane-county' },
]

/** The topics the guides already use as filters on the blog page. */
const TOPICS = ['Showers', 'Materials', 'Planning', 'Costs and permits', 'Stained glass and tile art']

const titleOf = (list: { title: string; value: string }[], value: unknown) =>
  list.find((item) => item.value === value)?.title

const extras = {
  name: 'extras',
  title: 'Extras (you can skip these)',
  options: { collapsible: true, collapsed: true },
}

const altField = defineField({
  name: 'alt',
  title: 'What is in this photo? (optional)',
  type: 'string',
  description: 'A few words, e.g. "Grey hex tile shower floor". Helps Google and people who can’t see the photo.',
})

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fieldsets: [extras],
  fields: [
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      description:
        'Add as many as you like. The first one is the main photo; drag to change the order. No people, house numbers or mail in the picture, please.',
      // The "Add photos" button replaces Sanity's own one-at-a-time "Add item".
      options: { layout: 'grid', disableActions: ['add', 'addBefore', 'addAfter', 'duplicate'] },
      components: { input: PhotosInput },
      of: [defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [altField] })],
      validation: (rule) => rule.required().min(1).error('Add at least one photo.'),
    }),
    defineField({
      name: 'jobType',
      title: 'What kind of job was it?',
      type: 'string',
      options: { list: JOB_TYPES, layout: 'radio' },
      validation: (rule) => rule.required().error('Pick the kind of job.'),
    }),
    defineField({
      name: 'town',
      title: 'Which town?',
      type: 'string',
      options: { list: TOWNS },
      validation: (rule) => rule.required().error('Pick a town.'),
    }),
    defineField({
      name: 'description',
      title: 'Tell us about it',
      type: 'text',
      rows: 5,
      description:
        'A sentence or two is plenty: what you built and what tile you used. Leave out the customer’s name and address.',
      validation: (rule) => rule.required().error('Write a sentence about the job.'),
    }),
    defineField({
      name: 'title',
      title: 'Your own title',
      type: 'string',
      fieldset: 'extras',
      description: 'Leave empty and the site writes one, e.g. "Tile shower in Eugene".',
    }),
    defineField({ name: 'seo', title: 'Google listing', type: 'seo', fieldset: 'extras' }),
  ],
  orderings: [
    { name: 'newest', title: 'Newest first', by: [{ field: '_createdAt', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', jobType: 'jobType', town: 'town', media: 'photos.0' },
    prepare: ({ title, jobType, town, media }) => {
      const job = titleOf(JOB_TYPES, jobType)
      const place = town === 'lane-county' ? 'Lane County' : titleOf(TOWNS, town)
      return {
        title: title || [jobType === 'other' ? 'Tile project' : job, place].filter(Boolean).join(' in ') || 'New project',
        media,
      }
    },
  },
})

export const blogPost = defineType({
  name: 'blogPost',
  title: 'Blog post',
  type: 'document',
  fieldsets: [extras],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'What the post is about, e.g. "How to clean a pebble shower floor".',
      validation: (rule) => rule.required().error('Give the post a title.'),
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true },
      fields: [altField],
      validation: (rule) =>
        rule.custom((value) =>
          (value as { asset?: unknown } | undefined)?.asset ? true : 'Add a photo.'
        ),
    }),
    defineField({
      name: 'body',
      title: 'Write your post',
      type: 'array',
      description: 'Just type. Press Enter for a new paragraph.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Text', value: 'normal' },
            { title: 'Heading', value: 'h2' },
          ],
          lists: [
            { title: 'Bullets', value: 'bullet' },
            { title: 'Numbers', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
            ],
            annotations: [
              {
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'Web address',
                    type: 'url',
                    validation: (rule) => rule.uri({ scheme: ['https', 'http', 'mailto', 'tel'] }),
                  }),
                ],
              },
            ],
          },
        }),
      ],
      validation: (rule) => rule.required().min(1).error('Write something first.'),
    }),
    defineField({
      name: 'topic',
      title: 'Topic',
      type: 'string',
      fieldset: 'extras',
      description: 'Adds the post to one of the filters on the blog page.',
      options: { list: TOPICS },
    }),
    defineField({
      name: 'byline',
      title: 'Whose name is on it?',
      type: 'string',
      fieldset: 'extras',
      description: 'Leave empty to show "Smile Tile". The daily blog posts use the guide author, like the written guides.',
      options: {
        list: [
          { title: 'Smile Tile', value: '' },
          { title: 'The guide author', value: 'guide' },
        ],
        layout: 'radio',
      },
    }),
    defineField({ name: 'seo', title: 'Google listing', type: 'seo', fieldset: 'extras' }),
  ],
  orderings: [
    { name: 'newest', title: 'Newest first', by: [{ field: '_createdAt', direction: 'desc' }] },
  ],
  preview: { select: { title: 'title', media: 'photo' } },
})
