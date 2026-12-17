'use strict';

const help = require('../config/blog-editor-help');

// Use the same field metadata as Content Manager's Configure the view screen.
// Existing layouts, relation main fields and all other editor settings are retained.
const placeFieldAfter = (rows, field, after) => {
  const kept = [];
  let existing = null;
  rows.forEach((row) => {
    const next = row.filter((item) => {
      if (item.name !== field) return true;
      existing = item;
      return false;
    });
    if (next.length) kept.push(next);
  });
  const entry = existing || { name: field, size: 12 };
  const index = kept.findIndex((row) => row.some((item) => item.name === after));
  kept.splice(index === -1 ? kept.length : index + 1, 0, [entry]);
  return kept;
};

const placeByTheNumbers = async (strapi) => {
  const service = strapi.plugin('content-manager').service('components');
  const component = service.findComponent('sections.learn');
  if (!component?.attributes?.byTheNumbers) return;
  const configuration = await service.findConfiguration(component);
  const edit = configuration.layouts?.edit;
  if (!Array.isArray(edit)) return;
  const names = edit.flat().map((item) => item.name);
  const latest = names.indexOf('latestEssays');
  const notes = names.indexOf('researchNotes');
  const current = names.indexOf('byTheNumbers');
  if (latest !== -1 && current > latest && (notes === -1 || current < notes)) return;
  await service.updateConfiguration(component, {
    ...configuration,
    layouts: {
      ...configuration.layouts,
      edit: placeFieldAfter(edit, 'byTheNumbers', 'latestEssays'),
    },
  });
};

const signalLayouts = {
  'api::signal.signal': [
    ['topic'], ['sourceName', 'logo'], ['title'], ['publishedDate', 'articleAuthor'],
    ['whyItMatters'], ['sourceUrl'], ['quote'], ['editorial_types'],
  ],
  'shared.signal-quote': [
    ['quote'], ['authorType'], ['author'], ['customAuthorName', 'customAuthorImage'],
    ['credentials', 'initials'],
  ],
};

module.exports = async function configureBlogEditor(strapi) {
  await placeByTheNumbers(strapi);
  const service = strapi.plugin('content-manager').service('components');
  const pageService = strapi.plugin('content-manager').service('content-types');
  for (const [uid, fields] of Object.entries(help)) {
    const isContentType = uid.startsWith('api::');
    const owner = isContentType ? pageService : service;
    const model = isContentType ? owner.findContentType(uid) : owner.findComponent(uid);
    const configuration = await owner.findConfiguration(model);
    const metadatas = { ...configuration.metadatas };
    let changed = false;
    for (const [field, values] of Object.entries(fields)) {
      if (!model.attributes[field] || !metadatas[field]?.edit) {
        throw new Error(`Missing blog editor field: ${uid}.${field}`);
      }
      const metadata = metadatas[field];
      if (Object.entries(values).some(([key, value]) => metadata.edit[key] !== value)) {
        metadatas[field] = { ...metadata, edit: { ...metadata.edit, ...values } };
        changed = true;
      }
    }
    const layout = signalLayouts[uid];
    if (layout) {
      const edit = layout.map(row => row.map(name => ({ name, size: 12 / row.length })));
      if (JSON.stringify(configuration.layouts.edit) !== JSON.stringify(edit)) {
        configuration.layouts.edit = edit;
        changed = true;
      }
    }
    if (changed) await owner.updateConfiguration(model, { ...configuration, metadatas });
  }
  const page = pageService.findContentType('api::page-blog.page-blog');
  const configuration = await pageService.findConfiguration(page);
  const values = require('../config/blog-page-editor-help').isEnabled;
  const metadata = configuration.metadatas.isEnabled;
  if (Object.entries(values).some(([key, value]) => metadata.edit[key] !== value)) {
    await pageService.updateConfiguration(page, {
      ...configuration,
      metadatas: {
        ...configuration.metadatas,
        isEnabled: { ...metadata, edit: { ...metadata.edit, ...values } },
      },
    });
  }
  const lab = pageService.findContentType('api::page-lq-lab.page-lq-lab');
  const labConfiguration = await pageService.findConfiguration(lab);
  const labValues = require('../config/lq-lab-page-editor-help').isEnabled;
  const labMetadata = labConfiguration.metadatas?.isEnabled;
  if (
    labMetadata?.edit &&
    Object.entries(labValues).some(([key, value]) => labMetadata.edit[key] !== value)
  ) {
    await pageService.updateConfiguration(lab, {
      ...labConfiguration,
      metadatas: {
        ...labConfiguration.metadatas,
        isEnabled: { ...labMetadata, edit: { ...labMetadata.edit, ...labValues } },
      },
    });
  }
  const card = service.findComponent('atoms.image-title-content-button');
  const cardConfiguration = await service.findConfiguration(card);
  const cardMetadata = cardConfiguration.metadatas?.isVisible;
  const cardValues = {
    label: 'Show card',
    description: 'Off: the card stays in this entry and is left out of the page. No empty card is rendered.',
  };
  if (
    cardMetadata?.edit &&
    Object.entries(cardValues).some(([key, value]) => cardMetadata.edit[key] !== value)
  ) {
    await service.updateConfiguration(card, {
      ...cardConfiguration,
      metadatas: {
        ...cardConfiguration.metadatas,
        isVisible: { ...cardMetadata, edit: { ...cardMetadata.edit, ...cardValues } },
      },
    });
  }
  await configureComponentFlag(service, 'molecules.quote', {
    label: 'Show block',
    description: 'Off: this quote stays in the entry and is left out of the page.',
  });
  await configureComponentFlag(service, 'shared.button', {
    label: 'Show button',
    description: 'Off: this button stays in the entry and is left out of the page. A group with no visible buttons is not rendered.',
  });
};

const configureComponentFlag = async (service, uid, values) => {
  const component = service.findComponent(uid);
  const configuration = await service.findConfiguration(component);
  const metadata = configuration.metadatas?.visible;
  if (
    !metadata?.edit ||
    !Object.entries(values).some(([key, value]) => metadata.edit[key] !== value)
  ) {
    return;
  }
  await service.updateConfiguration(component, {
    ...configuration,
    metadatas: {
      ...configuration.metadatas,
      visible: { ...metadata, edit: { ...metadata.edit, ...values } },
    },
  });
};
