'use strict';

const uid = 'shared.signal-with-quote';
const nextRelationId = require('./single-relation');

// A legacy quote belongs to the Signal originally selected on this card.
// When an editor replaces that Signal, drop the old link on this card only.
async function beforeUpdate({ params: { where, data } }) {
  if (data.signal === undefined) return;
  const card = await strapi.db.query(uid).findOne({
    where, populate: { signal: { select: ['id'] }, signalQuote: { select: ['id'] } },
  });
  const current = card?.signal?.id;
  if (card?.signalQuote && String(nextRelationId(data.signal, current)) !== String(current)) {
    data.signalQuote = null;
  }
}

module.exports = { models: [uid], beforeUpdate };
