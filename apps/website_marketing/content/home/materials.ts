import type { MaterialsAccordionProps } from '@/components/site/MaterialsAccordion'

/** Homepage materials accordion (reference parts/09_module-materialsAccordion.html): short heading, eight layers. */
export const materialsContent = {
  heading: 'Section',
  items: [
    {
      title: 'Layer One',
      description: 'Short layer description goes here in about twelve words of text',
      mediaLabel: 'Layer 1 visual 1:1',
    },
    {
      title: ['Ab', { sub: 'X' }, 'Cd', { sub: 'Y' }, ' Layer'],
      description:
        'Short layer description goes here explaining what this layer does for the panel',
      mediaLabel: 'Layer 2 visual 1:1',
    },
    {
      title: ['Ef', { sub: 'X' }, 'Gh', { sub: 'Y' }],
      description: 'Short layer description goes here explaining what this layer does for the cell',
      mediaLabel: 'Layer 3 visual 1:1',
    },
    {
      title: 'Layer Four',
      description:
        'A short layer description goes here to explain what this layer is used for in practice',
      mediaLabel: 'Layer 4 visual 1:1',
    },
    {
      title: 'Layer Five',
      description:
        'Longer layer description goes here with a little more detail about the material. A second sentence adds more detail.',
      mediaLabel: 'Layer 5 visual 1:1',
    },
    {
      title: 'Layer Six',
      description:
        'Short layer description goes here explaining what this layer does for the electrons',
      mediaLabel: 'Layer 6 visual 1:1',
    },
    {
      title: 'Layer Seven',
      description: 'Short layer description goes here explaining what this layer collects',
      mediaLabel: 'Layer 7 visual 1:1',
    },
    {
      title: 'Layer Eight',
      description: 'Short layer description goes here with about ten words',
      mediaLabel: 'Layer 8 visual 1:1',
    },
  ],
} satisfies MaterialsAccordionProps
