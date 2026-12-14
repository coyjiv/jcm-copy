'use strict';

// Component database lifecycles receive numeric IDs after Strapi resolves
// document IDs. Admin forms may also send an unchanged connect/disconnect pair.
function relationId(value) {
  const entry = Array.isArray(value) ? value.at(-1) : value;
  return entry?.id ?? entry?.documentId ?? entry ?? null;
}

module.exports = function nextRelationId(change, current) {
  if (change === undefined) return current;
  if (change === null || typeof change !== 'object' || Array.isArray(change) || change.id || change.documentId) {
    return relationId(change);
  }
  if ('set' in change) return relationId(change.set);
  if (change.connect?.length) return relationId(change.connect);
  if (change.disconnect?.some(entry => String(relationId(entry)) === String(current))) return null;
  return current;
};
