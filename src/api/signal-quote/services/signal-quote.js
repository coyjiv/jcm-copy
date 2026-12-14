'use strict';

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::signal-quote.signal-quote');
