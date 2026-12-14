'use strict';

const componentHelp = {
  label: {
    label: 'Topic name',
    description: 'The text visitors see in the Topic dropdown and in the notification email.',
  },
  key: {
    label: 'Key',
    description: 'Leave the existing value. speaking_media stays selected on About, and j_ventures on J.Ventures. Set a new key only when you add a topic.',
  },
};

const fieldHelp = {
  label: 'Contact form topics',
  description: 'The Topic dropdown on every contact form. Rename a topic name to change what visitors see. Leave Key unchanged. Publish Global Info and rebuild the website to apply changes.',
};

module.exports = async function configureGlobalInfoEditor(strapi) {
  const components = strapi.plugin('content-manager').service('components');
  const component = components.findComponent('shared.contact-topic');
  if (!component) return;
  const componentConfiguration = await components.findConfiguration(component);
  const metadatas = { ...componentConfiguration.metadatas };
  let componentChanged = false;
  for (const [field, values] of Object.entries(componentHelp)) {
    if (!component.attributes[field] || !metadatas[field]?.edit) {
      throw new Error(`Missing editor field: shared.contact-topic.${field}`);
    }
    const metadata = metadatas[field];
    if (Object.entries(values).some(([key, value]) => metadata.edit[key] !== value)) {
      metadatas[field] = { ...metadata, edit: { ...metadata.edit, ...values } };
      componentChanged = true;
    }
  }
  if (componentChanged) {
    await components.updateConfiguration(component, { ...componentConfiguration, metadatas });
  }

  const contentTypes = strapi.plugin('content-manager').service('content-types');
  const globalInfo = contentTypes.findContentType('api::global-info.global-info');
  if (!globalInfo?.attributes?.contactTopics) return;
  const configuration = await contentTypes.findConfiguration(globalInfo);
  const metadata = configuration.metadatas?.contactTopics;
  if (!metadata?.edit) throw new Error('Missing editor field: api::global-info.global-info.contactTopics');
  if (Object.entries(fieldHelp).some(([key, value]) => metadata.edit[key] !== value)) {
    await contentTypes.updateConfiguration(globalInfo, {
      ...configuration,
      metadatas: {
        ...configuration.metadatas,
        contactTopics: { ...metadata, edit: { ...metadata.edit, ...fieldHelp } },
      },
    });
  }
};
