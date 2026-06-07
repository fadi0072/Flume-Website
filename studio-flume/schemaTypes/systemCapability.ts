import {defineType, defineField} from 'sanity'

export const systemCapabilityType = defineType({
  name: 'systemCapability',
  title: 'System Capability',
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
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    // defineField({
    //   name: 'capabilities',
    //   title: 'Capabilities',
    //   type: 'array',
    //   of: [
    //     {
    //       type: 'object',
    //       fields: [
    //         defineField({
    //           name: 'title',
    //           title: 'Capability Title',
    //           type: 'string',
    //           validation: (rule) => rule.required(),
    //         }),
    //         defineField({
    //           name: 'description',
    //           title: 'Capability Description',
    //           type: 'text',
    //           validation: (rule) => rule.required(),
    //         }),
    //         defineField({
    //           name: 'icon',
    //           title: 'Capability Icon',
    //           type: 'image',
    //           options: {
    //             hotspot: true,
    //           },
    //         }),
    //         defineField({
    //           name: 'features',
    //           title: 'Features',
    //           type: 'array',
    //           of: [{type: 'string'}],
    //         }),
    //         defineField({
    //           name: 'order',
    //           title: 'Display Order',
    //           type: 'number',
    //           validation: (rule) => rule.required().min(1),
    //         }),
    //       ],
    //     },
    //   ],
    //   validation: (rule) => rule.required().min(1),
    // }),
    defineField({
      name: 'primaryButton',
      title: 'Primary Button',
      type: 'object',
      fields: [
        defineField({
          name: 'text',
          title: 'Button Text',
          type: 'string',
        }),
        defineField({
          name: 'link',
          title: 'Button Link',
          type: 'string',
        }),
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
      order: 'order',
    },
    prepare({title, order}) {
      return {
        title,
        subtitle: `Order: ${order}`,
      }
    },
  },
})

export default systemCapabilityType
