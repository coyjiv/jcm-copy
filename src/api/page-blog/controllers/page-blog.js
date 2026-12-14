'use strict';

/**
 * page-blog controller
 */

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::page-blog.page-blog', ({ strapi }) => ({
  async find(ctx) {
    const cards = ctx.query.populate?.slicer?.on?.['sections.blog-explore']
      ?.populate?.signals?.populate?.signalWithQuotes?.populate;
    const legacy = cards?.signalQuote?.populate;
    // Older sites request a quotation component and an author's icon. On the
    // flat schema the text is a scalar and the portrait uses a media field.
    if (legacy?.quote && legacy.author?.populate?.icon &&
        strapi.contentType('api::signal-quote.signal-quote').attributes.quote.type === 'text') {
      delete legacy.quote;
      legacy.customAuthorImage = true;
      legacy.author.populate.media = legacy.author.populate.icon;
      delete legacy.author.populate.icon;
    }
    return super.find(ctx);
  },
}));
