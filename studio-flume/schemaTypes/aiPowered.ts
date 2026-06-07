import {defineType, defineField} from 'sanity'

export const aiPoweredType = defineType({
  name: 'aiPowered',
  title: 'AI Powered Section',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Main Heading',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
    }),
    defineField({
      name: 'descriptions',
      title: 'Descriptions',
      type: 'array',
      of: [{type: 'string'}],
      description: 'List of descriptions that will cycle through',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'animations',
      title: 'Lottie Animations',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'name',
              title: 'Animation Name',
              type: 'string',
            }),
            defineField({
              name: 'file',
              title: 'Animation File',
              type: 'file',
              options: {
                accept: '.json',
              },
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      validation: (rule) => rule.required().min(1),
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'subtitle',
      order: 'order',
    },
    prepare({title, subtitle, order}) {
      return {
        title,
        subtitle: subtitle ? `${subtitle} - Order: ${order}` : `Order: ${order}`,
      }
    },
  },
})

export default aiPoweredType
