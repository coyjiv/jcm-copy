'use strict';

const { errors } = require('@strapi/utils');

const UID = 'shared.signal-quote';
const nextRelationId = require('./single-relation');

async function validate({ params }) {
  const { data, where } = params;
  const current = where && await strapi.db.query(UID).findOne({ where, populate: { author: true } });
  const authorType = data.authorType ?? current?.authorType ?? 'Existing author';

  if (authorType === 'Custom author') {
    const name = 'customAuthorName' in data ? data.customAuthorName : current?.customAuthorName;
    if (!name?.trim()) throw new errors.ValidationError('Enter a custom author name for the quote.');
    data.author = null;
  } else {
    if (!nextRelationId(data.author, current?.author?.id)) {
      throw new errors.ValidationError('Select an author from Authors for the quote.');
    }
    data.customAuthorName = null;
    data.customAuthorImage = null;
  }
}

module.exports = { models: [UID], beforeCreate: validate, beforeUpdate: validate };
