// An empty SQLite deployment must never expose Strapi's first-admin setup.
// Restore a verified snapshot and uploads over SSH before starting this fork.
if (process.env.RAILWAY_SERVICE_NAME === 'jcm-copy' && process.env.DATABASE_CLIENT === 'sqlite') {
  const fs = require('node:fs');
  const file = process.env.DATABASE_FILENAME || '.tmp/data.db';
  fs.mkdirSync('.tmp', { recursive: true });
  fs.mkdirSync('public/uploads', { recursive: true });
  function ready() {
    if (!fs.existsSync(file) || !fs.readdirSync('public/uploads').some(f => f !== '.gitkeep')) return false;
    const db = new (require('better-sqlite3'))(file, { readonly: true, fileMustExist: true });
    try {
      return db.prepare('SELECT count(*) AS n FROM admin_users').get().n > 0;
    } finally {
      db.close();
    }
  }
  if (!ready()) {
    console.log('Awaiting verified CMS fork database and uploads.');
    const timer = setInterval(() => { if (ready()) clearInterval(timer); }, 2000);
  }
}
