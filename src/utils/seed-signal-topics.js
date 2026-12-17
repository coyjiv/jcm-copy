'use strict';

const SIGNAL_TOPICS = [
  { title: 'Health & Longevity', slug: 'health-longevity', order: 100 },
  { title: 'Technology & the Future of Humanity', slug: 'technology-future-of-humanity', order: 101 },
  { title: 'Human Potential & Society', slug: 'human-potential-society', order: 102 },
];

module.exports = async function seedSignalTopics(strapi) {
  const uid = 'api::topic.topic';
  if (!strapi.contentType(uid)) return;
  for (const topic of SIGNAL_TOPICS) {
    const existing = await strapi.db.query(uid).findOne({ where: { slug: topic.slug } });
    if (existing) continue;
    await strapi.documents(uid).create({
      status: 'published',
      data: { ...topic, isSignalTopic: true },
    });
    strapi.log.info(`[topics] seeded Signal topic ${topic.slug}`);
  }
};
