import {defineType, defineField} from 'sanity'

export const contactUsPageType = defineType({
  name: 'contactUsPage',
  title: 'Contact Us Page',
  type: 'document',
  fields: [
    defineField({
      name: 'pageTitle',
      title: 'Page Title',
      type: 'string',
      description: 'The title of the contact us page (used for SEO)',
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
      name: 'emailText',
      title: 'Email Text',
      type: 'string',
      description: 'email Text',
      validation: (rule) => rule.required(),
    }),

    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      description: 'email',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'bookingButton',
      title: 'booking Button',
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
    defineField({
      name: 'submitButtoon',
      title: 'Submit Button',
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
    defineField({
      name: 'submitDescription',
      title: 'Submit Description',
      type: 'text',
      description: 'Submit Description',
      validation: (rule) => rule.required(),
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
        title: title || 'Contact Us Page',
        subtitle: `Hero Components: ${count} | Status: ${isActive ? 'Active' : 'Inactive'}`,
      }
    },
  },
})

export default contactUsPageType
