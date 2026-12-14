module.exports = ({ env }) => {
  return {
    "netlify-deployments": {
      enabled: true,
      resolve: "./src/plugins/strapi-plugin-netlify-deployments",
      config: {
        accessToken: env("NETLIFY_TOKEN"),
        sites: [
          {
            name: env("NETLIFY_DEPLOY_NAME"),
            id: env("NETLIFY_DEPLOY_ID"),
            buildHook: env("NETLIFY_BUILD_HOOK"),
            branch: env("NETLIFY_DEPLOY_BRANCH"),
          },
        ],
      },
    },
    email: {
      config: {
        provider: 'nodemailer',
        providerOptions: {
          host: env('EMAIL_SMTP_HOST', 'localhost'), // Changed from '0.0.0.0' to 'localhost'
          port: env('EMAIL_SMTP_PORT', 1025),
          secure: env.bool('EMAIL_SMTP_SECURE', false),
          // Only include auth if credentials are provided
          ...(env('EMAIL_SMTP_USER') && env('EMAIL_SMTP_PASS') ? {
            auth: {
              user: env('EMAIL_SMTP_USER'),
              pass: env('EMAIL_SMTP_PASS'),
            },
          } : {}),
          // For debugging
          debug: true,
          logger: true,
        },
        settings: {
          defaultFrom: env('EMAIL_SETTINGS_DEFAULT_FROM', 'noreply@yourdomain.com'),
          defaultReplyTo: env('EMAIL_SETTINGS_DEFAULT_REPLY_TO', 'noreply@yourdomain.com'),
        },
      },
    },
    "deep-populate": {
      enabled: true,
      config: {
        useCache: true, // default
        replaceWildcard: true, // default - expands populate=* into a deep populate object
      },
    },
    oembed: {
      enabled: false, // v4-era local plugin, not v5-compatible yet; not referenced by any content type
      resolve: "./src/plugins/strapi-plugin-oembed",
    },
    upload: {
      config: {
        quality: 90,
        // breakpoints: {
        //   small: 750,
        // },
        providerOptions: {
          localServer: {
            maxage: 31536000 * 4,
          },
        },
      },
    },
    // CKEditor 5 (@_sh/strapi-plugin-ckeditor, Strapi v5 fork). Its plugin id is
    // `ckeditor5` (strapi.name), and it registers the custom field
    // plugin::ckeditor5.CKEditor (type richtext).
    ckeditor5: {
      enabled: true, // npm @_sh/strapi-plugin-ckeditor — no resolve needed
    },
  };
};

