import pluginPkg from "../../package.json";
import pluginId from "./pluginId";
import PluginIcon from "./components/PluginIcon";

const name = pluginPkg.strapi.name;

const prefixPluginTranslations = (trad, pluginId) => {
  if (!pluginId) {
    throw new TypeError("pluginId can't be empty");
  }
  return Object.keys(trad).reduce((acc, current) => {
    acc[`${pluginId}.${current}`] = trad[current];
    return acc;
  }, {});
};

export default {
  register(app) {
    app.addMenuLink({
      to: `plugins/${pluginId}`,
      icon: PluginIcon,
      intlLabel: {
        id: `${pluginId}.plugin.name`,
        defaultMessage: "Netlify Deployments",
      },
      Component: () => import("./pages/App"),
      permissions: [],
    });

    const settingsBaseName = `${pluginId}-settings`;
    app.addSettingsLink(
      {
        id: settingsBaseName,
        intlLabel: {
          id: `${settingsBaseName}.links-header`,
          defaultMessage: "Netlify Deployments",
        },
      },
      [
        {
          intlLabel: {
            id: `${settingsBaseName}.link-configuration-label`,
            defaultMessage: "Configuration",
          },
          id: `${settingsBaseName}-link-configuration`,
          to: `${pluginId}`,
          Component: () => import("./pages/SettingsApp"),
          permissions: [],
        },
      ]
    );

    app.registerPlugin({
      id: pluginId,
      isReady: true,
      name,
    });
  },

  bootstrap(app) { },
  async registerTrads({ locales }) {
    const importedTrads = await Promise.all(
      locales.map((locale) => {
        return import(`./translations/${locale}.json`)
          .then(({ default: data }) => {
            return {
              data: prefixPluginTranslations(data, pluginId),
              locale,
            };
          })
          .catch(() => {
            return {
              data: {},
              locale,
            };
          });
      })
    );

    return Promise.resolve(importedTrads);
  },
};
