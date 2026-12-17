'use strict';

const slugifyKey = (value) =>
  String(value || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/**
 * strapi-plugin-navigation v3 Zod-parses audiences as
 * { id, documentId, name, key: string }. v4 leftovers can have key=null,
 * which makes GET /api/navigation/render/* return 500 and fails the
 * Netlify Eleventy build.
 */
const backfillNavigationAudienceKeys = async (strapi) => {
  const audiences = await strapi.db
    .query('plugin::navigation.audience')
    .findMany();

  const used = new Set(
    audiences
      .map((audience) => audience.key)
      .filter((key) => typeof key === 'string' && key.length > 0)
  );

  let updated = 0;

  for (const audience of audiences) {
    if (typeof audience.key === 'string' && audience.key.length > 0) {
      continue;
    }

    let key = slugifyKey(audience.name) || `audience-${audience.id}`;
    if (used.has(key)) {
      key = `${key}-${audience.id}`;
    }
    used.add(key);

    await strapi.db.query('plugin::navigation.audience').update({
      where: { id: audience.id },
      data: { key },
    });

    updated += 1;
    strapi.log.info(
      `[navigation] backfilled audience key id=${audience.id} name="${audience.name}" key="${key}"`
    );
  }

  if (updated === 0) {
    strapi.log.info('[navigation] audience keys already populated');
  }
};

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  async register({ strapi }) {
    // Two released schemas used the same table. Keep the installed shape so
    // Strapi's schema sync preserves the old quotes and their author links.
    const legacy = strapi.contentType('api::signal-quote.signal-quote');
    if (await strapi.db.getSchemaConnection().hasColumn(legacy.collectionName, 'author_type')) {
      Object.assign(legacy.attributes, {
        quote: { type: 'text', required: true },
        authorType: { type: 'enumeration', enum: ['Existing author', 'Custom author'], required: true, default: 'Existing author' },
        author: { type: 'relation', relation: 'manyToOne', target: 'api::author.author' },
        customAuthorName: { type: 'string' },
        customAuthorImage: { type: 'media', multiple: false, allowedTypes: ['images'] },
      });
    }
  },

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    strapi.db.lifecycles.subscribe(require('./utils/validate-signal-quote'));
    strapi.db.lifecycles.subscribe(require('./utils/signal-card'));
    // UI guidance must not prevent the CMS from starting if configuration fails.
    try {
      await require('./utils/configure-blog-editor')(strapi);
    } catch (error) {
      strapi.log.warn(`Blog editor help could not be configured: ${error.message}`);
    }

    try {
      await require('./utils/configure-global-info-editor')(strapi);
    } catch (error) {
      strapi.log.warn(`Global Info editor help could not be configured: ${error.message}`);
    }

    try {
      await require('./utils/seed-contact-topics')(strapi);
    } catch (error) {
      strapi.log.warn(`Contact form topics could not be seeded: ${error.message}`);
    }

    try {
      await require('./utils/seed-signal-topics')(strapi);
    } catch (error) {
      strapi.log.warn(`Signal topics could not be seeded: ${error.message}`);
    }

    try {
      await backfillNavigationAudienceKeys(strapi);
    } catch (error) {
      strapi.log.error(
        '[navigation] failed to backfill audience keys',
        error
      );
    }
  },
};
