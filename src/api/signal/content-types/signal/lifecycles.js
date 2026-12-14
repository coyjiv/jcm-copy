'use strict';

// Once an editor supplies a quote, deleting it should leave this Signal
// without a quote, even on a Blog card with an old attribution attached.
function markQuoteManaged({ params: { data } }) {
  if (data.quote) data.quoteManaged = true;
}

module.exports = { beforeCreate: markQuoteManaged, beforeUpdate: markQuoteManaged };
