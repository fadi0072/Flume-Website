import {defineType, defineField} from 'sanity'

export const legalDocumentsType = defineType({
  name: 'legalDocuments',
  title: 'Legal Documents',
  type: 'document',
  fields: [
    defineField({
      name: 'privacyPolicy',
      title: 'Privacy Policy',
      type: 'text',
      description: 'html code of Privacy Policy',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'termConditions',
      title: 'Term & Conditions',
      type: 'text',
      description: 'html code of Term & Conditions',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    prepare(selection) {
      return {
        title: 'legal Document',
      }
    },
  },
})

export default legalDocumentsType
