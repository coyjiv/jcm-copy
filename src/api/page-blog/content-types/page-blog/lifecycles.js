'use strict';

const { errors } = require('@strapi/utils');

async function validateFeaturedBook({ params }) {
  // The dynamic zone can contain several Explore blocks. By this stage Strapi
  // has saved their components inside the current document transaction.
  const explore = params.data.slicer?.filter(block => block.__component === 'sections.blog-explore') || [];
  if (explore.length < 2) return;
  const blocks = await strapi.db.query('sections.blog-explore').findMany({
    where: { id: { $in: explore.map(block => block.id) } },
    populate: { readersDesk: { populate: { featuredBook: { select: ['id'] } } } },
  });
  if (blocks.filter(block => block.readersDesk?.featuredBook).length > 1) {
    throw new errors.ValidationError('Choose a featured book in only one Readers’ Desk section on this page.');
  }
}

module.exports = { beforeCreate: validateFeaturedBook, beforeUpdate: validateFeaturedBook };
