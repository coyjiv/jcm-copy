module.exports = [
  "strapi::logger",
  "strapi::errors",
  "strapi::cors",
  "strapi::poweredBy",
  "strapi::query",
  "strapi::body",
  "strapi::session",
  "strapi::favicon",
  "strapi::public",
  {
    name: "strapi::security",
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          "script-src": ["'self'", "https://cdn.ckeditor.com"],
          "connect-src": ["'self'", "https:", "https://cdn.ckeditor.com"],
          "frame-src": ["'self'", "https:", "https://cdn.ckeditor.com"],
          "img-src": [
            "'self'",
            "data:",
            "blob:",
            "res.cloudinary.com", // cloudinary images
            "lh3.googleusercontent.com", // google avatars
            "platform-lookaside.fbsbx.com", // facebook avatars
            "dl.airtable.com", // strapi marketplace
            `https:`,
            "https://cdn.ckeditor.com",
          ],
          "media-src": [
            "'self'",
            "data:",
            "blob:",
            "https:",
            "market-assets.strapi.io",
            "res.cloudinary.com",
            "https://cdn.ckeditor.com",
          ],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
];
