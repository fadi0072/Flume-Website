import {defineType, defineField} from 'sanity'

export const aboutUsPageType = defineType({
  name: 'aboutUsPage',
  title: 'About Us Page',
  type: 'document',
  fields: [
    defineField({
      name: 'pageTitle',
      title: 'Page Title',
      type: 'string',
      description: 'The title of the about us page (used for SEO)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'pageSubTitle',
      title: 'Page sub Title',
      type: 'string',
      description: 'The sub title of the about us page (used for SEO)',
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
      name: 'pageAnimation',
      title: 'Lottie Animation JSON',
      type: 'file',
      options: {
        accept: '.json',
      },
    }),
    defineField({
      name: 'ourDifferenceTitle',
      title: 'Our Difference',
      type: 'string',
      description: 'The title of the about us page (used for SEO)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'ourDifference',
      title: 'Our Difference',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'ourDifference'}]}],
      description: 'Array of Our Difference banner components',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'aboutUsProcessTitle',
      title: 'About Us Process',
      type: 'string',
      description: 'The About Us Process of the about us page (used for SEO)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'aboutUsProcess',
      title: 'About Us Process Section',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'aboutUsProcess'}]}],
      description: 'Array of about us process components',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'engineeringLeverage',
      title: 'Engineering Leverage Section',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'engineeringLeverage'}]}],
      description: 'Array of engineering leverage components',
      validation: (rule) => rule.required().min(1),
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
        title: title || 'About Us Page',
        subtitle: `Hero Components: ${count} | Status: ${isActive ? 'Active' : 'Inactive'}`,
      }
    },
  },
})

export default aboutUsPageType
