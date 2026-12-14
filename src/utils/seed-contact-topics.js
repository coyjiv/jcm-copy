'use strict';

const DEFAULT_TOPICS = [
  { key: 'speaking_media', label: 'Speaking and media' },
  { key: 'book', label: 'The book' },
  { key: 'review', label: 'The Longevity Intelligence Review' },
  { key: 'j_ventures', label: 'J.Ventures' },
  { key: 'other', label: 'Other' },
];

const hasTopics = (entry) =>
  Array.isArray(entry?.contactTopics) && entry.contactTopics.some((item) => item && String(item.label || '').trim());

// Fill only an empty list. Updates the existing draft or published row in place
// and does not publish other unpublished Global Info edits.
module.exports = async function seedContactTopics(strapi) {
  const uid = 'api::global-info.global-info';
  if (!strapi.contentType(uid)?.attributes?.contactTopics) return;
  const entries = await strapi.db.query(uid).findMany({
    populate: { contactTopics: true },
  });
  for (const entry of entries) {
    if (hasTopics(entry)) continue;
    await strapi.entityService.update(uid, entry.id, {
      data: { contactTopics: DEFAULT_TOPICS },
    });
    strapi.log.info(`[global-info] seeded contact form topics on entry ${entry.id}`);
  }
};
