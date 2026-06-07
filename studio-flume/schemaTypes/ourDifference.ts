import {defineType, defineField} from 'sanity'

export const ourDifferenceType = defineType({
  name: 'ourDifference',
  title: 'Card List',
  type: 'document',
  preview: {
    select: {
      title: 'pageName',
      subtitle: 'order',
      media: 'icon',
    },
  },
  fields: [
    defineField({
      name: 'pageName',
      title: 'Page Title',
      type: 'string',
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
      name: 'forGrid',
      title: 'Grid Position',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'x',
      title: 'x',
      type: 'string',
      // validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'y',
      title: 'y',
      type: 'string',
      // validation: (rule) => rule.o(),
    }),
    defineField({
      name: 'degree',
      title: 'Degree',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'depth',
      title: 'depth',
      type: 'string',
      // validation: (rule) => rule.o(),
    }),
    defineField({
      name: 'leftColor',
      title: 'Left Color',
      type: 'string',
      // validation: (rule) => rule.o(),
    }),
    defineField({
      name: 'borderColorRight',
      title: 'Right Border Color',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'borderColorLeft',
      title: 'Left Border Color',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cardBG',
      title: 'Card Background',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      // validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'content',
      title: 'Content',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Order',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
  ],
})

export default ourDifferenceType
