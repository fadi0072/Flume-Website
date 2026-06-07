import {defineType, defineField} from 'sanity'

export const footerType = defineType({
  name: 'footer',
  title: 'Footer',
  type: 'document',
  fields: [
    defineField({
      name: 'footerTitle',
      title: 'Footer Title',
      type: 'string',
      description: 'The title of the contact us footer (used for SEO)',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'footerSubTitle',
      title: 'Footer Sub Title',
      type: 'string',
      description: 'The subtitle of the contact us footer',
      validation: (rule) => rule.required(),
    }),

    // ✅ Taglines Section
    defineField({
      name: 'footerTaglines',
      title: 'Footer Taglines',
      type: 'array',
      description: 'Add short taglines like "Infrastructure-first", "Automation-ready"...',
      of: [{type: 'string'}],
      validation: (rule) => rule.min(1).required(),
    }),

    // ✅ Buttons Section
    defineField({
      name: 'conversionButton',
      title: 'Conversion Button',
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
      name: 'seeWorkButton',
      title: 'See Work Button',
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
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    // ✅ Social Media Buttons
    defineField({
      name: 'facebookButton',
      title: 'Facebook Button',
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
      name: 'instagramButton',
      title: 'Instagram Button',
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
      name: 'linkedinButton',
      title: 'LinkedIn Button',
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

    // ✅ Legal Links
    defineField({
      name: 'privacyPolicy',
      title: 'Privacy Policy',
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
      name: 'termOfUse',
      title: 'Term of Use',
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
      title: 'footerTitle',
      taglines: 'footerTaglines',
    },
    prepare({title, taglines}) {
      return {
        title: title || 'Footer',
        subtitle: taglines ? taglines.join(' / ') : 'No taglines added',
      }
    },
  },
})

export default footerType
