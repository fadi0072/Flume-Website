import {defineType, defineField} from 'sanity'

export const mainPageType = defineType({
  name: 'mainPage',
  title: 'Main Page',
  type: 'document',
  fields: [
    defineField({
      name: 'pageTitle',
      title: 'Page Title',
      type: 'string',
      description: 'The title of the main page (used for SEO)',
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
      of: [{type: 'reference', to: [{type: 'hero'}]}],
      description: 'Array of hero banner components',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'aiPowered',
      title: 'AI Powered Section',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'aiPowered'}]}],
      description: 'Array of AI powered section components',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'systemCapability',
      title: 'System Capability Section',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'systemCapability'}]}],
      description: 'Array of system capability section components',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'featureCards',
      title: 'Feature Cards Section',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'featureCard'}]}],
      description: 'Array of feature card components',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'processBuild',
      title: 'Process Build Section',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'processBuild'}]}],
      description: 'Array of process build section components',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'whatWeBuild',
      title: 'What We Build Section',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'whatWeBuild'}]}],
      description: 'Array of what we build section components',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'letsBuild',
      title: "Let's Build Section",
      type: 'array',
      of: [{type: 'reference', to: [{type: 'letsBuild'}]}],
      description: "Array of let's build section components",
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'cta',
      title: 'Call to Action Section',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'cta'}]}],
      description: 'Array of CTA section components',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'seoSettings',
      title: 'SEO Settings',
      type: 'object',
      fields: [
        defineField({
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'string',
          description: 'SEO meta title (if different from page title)',
        }),
        defineField({
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
          description: 'SEO meta description (if different from page description)',
        }),
        defineField({
          name: 'keywords',
          title: 'Keywords',
          type: 'array',
          of: [{type: 'string'}],
          description: 'SEO keywords for the page',
        }),
        defineField({
          name: 'ogImage',
          title: 'Open Graph Image',
          type: 'image',
          description: 'Image for social media sharing',
          options: {
            hotspot: true,
          },
        }),
      ],
    }),
    defineField({
      name: 'pageSettings',
      title: 'Page Settings',
      type: 'object',
      fields: [
        defineField({
          name: 'isActive',
          title: 'Page Active',
          type: 'boolean',
          description: 'Whether this page configuration is currently active',
          initialValue: true,
        }),
        defineField({
          name: 'lastModified',
          title: 'Last Modified',
          type: 'datetime',
          description: 'When this page configuration was last updated',
          readOnly: true,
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
        title: title || 'Main Page',
        subtitle: `Hero Components: ${count} | Status: ${isActive ? 'Active' : 'Inactive'}`,
      }
    },
  },
})

export default mainPageType
