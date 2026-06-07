import {defineType, defineField} from 'sanity'

export const gradientCardType = defineType({
  name: 'gradientCard',
  title: 'Gradient Card',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'gridPosition',
      title: 'Grid Position',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'gradientDegree',
      title: 'Gradient Degree',
      type: 'number',
      validation: (rule) => rule.min(0).max(360),
    }),
    defineField({
      name: 'borderColorRight',
      title: 'Right Border Color',
      type: 'string',
    }),
    defineField({
      name: 'borderColorLeft',
      title: 'Left Border Color',
      type: 'string',
    }),
    defineField({
      name: 'cardBackground',
      title: 'Card Background Gradient',
      type: 'text',
    }),
    defineField({
      name: 'xOffset',
      title: 'X Offset',
      type: 'number',
    }),
    defineField({
      name: 'yOffset',
      title: 'Y Offset',
      type: 'number',
    }),
    defineField({
      name: 'depth',
      title: 'Depth',
      type: 'number',
    }),
    defineField({
      name: 'leftColor',
      title: 'Left Color',
      type: 'string',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'What We Build', value: 'what-we-build'},
          {title: 'Solutions', value: 'solutions'},
          {title: 'About Us', value: 'about-us'},
        ],
      },
      validation: (rule) => rule.required(),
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
      content: 'content',
      category: 'category',
      order: 'order',
    },
    prepare({title, content, category, order}) {
      return {
        title: title || content?.substring(0, 50) + '...',
        subtitle: `${category} - Order: ${order}`,
      }
    },
  },
})

export default gradientCardType

