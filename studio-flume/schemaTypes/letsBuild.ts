import {defineType, defineField} from 'sanity'

export const letsBuildType = defineType({
  name: 'letsBuild',
  title: 'Lets Build Section',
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
    // defineField({
    //   name: 'description',
    //   title: 'Description',
    //   type: 'text',
    // }),
    // defineField({
    //   name: 'buildOptions',
    //   title: 'Build Options',
    //   type: 'array',
    //   of: [
    //     {
    //       type: 'object',
    //       fields: [
    //         defineField({
    //           name: 'title',
    //           title: 'Option Title',
    //           type: 'string',
    //           validation: (rule) => rule.required(),
    //         }),
    //         defineField({
    //           name: 'description',
    //           title: 'Option Description',
    //           type: 'text',
    //           validation: (rule) => rule.required(),
    //         }),
    //         defineField({
    //           name: 'icon',
    //           title: 'Option Icon',
    //           type: 'image',
    //           options: {
    //             hotspot: true,
    //           },
    //         }),
    //         defineField({
    //           name: 'link',
    //           title: 'Option Link',
    //           type: 'string',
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

export default letsBuildType
