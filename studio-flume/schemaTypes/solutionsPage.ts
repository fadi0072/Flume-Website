import {defineType, defineField} from 'sanity'

export const solutionsPageType = defineType({
  name: 'solutionsPage',
  title: 'Solutions Page',
  type: 'document',
  fields: [
    defineField({
      name: 'pageTitle',
      title: 'Page Title',
      type: 'string',
      description: 'The title of the solutions page (used for SEO)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'pageSubTitle',
      title: 'Page Sub Title',
      type: 'string',
      description: 'The title of the contact us page (used for SEO)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'pageDescription',
      title: 'Page Description',
      type: 'text',
      description: 'Meta description for SEO purposes',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroBanner',
      title: 'Hero Banner',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'ourDifference'}]}],
      description: 'Array of hero banner components',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'readyTitle',
      title: 'Ready Title',
      type: 'string',
      description: 'The Ready title of the solutions page',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'primaryButton',
      title: 'Primary Button',
      type: 'object',
      fields: [
        defineField({
          name: 'text',
          title: 'Button Text',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'link',
          title: 'Button Link',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'pageTitle',
      heroCount: 'heroBanner',
      isActive: 'pageSettings.isActive',
    },
    prepare({title, heroCount, isActive}) {
      const count = Array.isArray(heroCount) ? heroCount.length : 0
      return {
        title: title || 'Solutions Page',
        subtitle: `Hero Components: ${count} | Status: ${isActive ? 'Active' : 'Inactive'}`,
      }
    },
  },
})

export default solutionsPageType
