export default {
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Product Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: { source: 'name', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['Tops', 'Bottoms', 'Outerwear', 'Accessories', 'Footwear'],
      },
    },
    {
      name: 'price',
      title: 'Price (ZMW)',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'frontImage',
      title: 'Front Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'backImage',
      title: 'Back Image',
      type: 'image',
      options: { hotspot: true },
      description: 'Optional. If added, a Front/Back toggle appears on the product page.',
    },
    {
      name: 'images',
      title: 'Additional Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
      description: 'Optional extra detail shots shown below the front/back toggle.',
    },
    {
      name: 'variants',
      title: 'Variants (Size / Color)',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'variant',
          fields: [
            { name: 'size', title: 'Size', type: 'string' },
            { name: 'color', title: 'Color', type: 'string' },
            {
              name: 'inStock',
              title: 'In Stock',
              type: 'boolean',
              initialValue: true,
            },
            { name: 'stockCount', title: 'Stock Count', type: 'number' },
          ],
          preview: {
            select: { size: 'size', color: 'color', inStock: 'inStock' },
            prepare({ size, color, inStock }) {
              return {
                title: [size, color].filter(Boolean).join(' / ') || 'Variant',
                subtitle: inStock ? 'In stock' : 'Sold out',
              }
            },
          },
        },
      ],
    },
    {
      name: 'featured',
      title: 'Featured on Homepage',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'status',
      title: 'Status',
      type: 'string',
      options: { list: ['Live', 'Sold Out', 'Coming Soon', 'Draft'] },
      initialValue: 'Draft',
    },
  ],
  preview: {
    select: { title: 'name', media: 'frontImage', subtitle: 'price', status: 'status' },
    prepare({ title, media, subtitle, status }) {
      return {
        title,
        media,
        subtitle: `K${subtitle ?? '0'} - ${status ?? 'Draft'}`,
      }
    },
  },
}
