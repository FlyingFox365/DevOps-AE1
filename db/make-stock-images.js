// Run from the REPO ROOT (Node 18+):   node db/make-stock-images.js
// Writes db/init/04_stock_images_blob.sql (images stored as hex inside the SQL).
//
// Each picture is taken from a LOCAL file if you put one in db/stock-images/,
// otherwise it is downloaded (3 tries; recipe photos fall back to random photos from picsum.photos). Local file names (jpg, png or webp):
//   users:   <username>.jpg          e.g. User1.jpg, ChefMaria.jpg
//   recipes: <recipe title>.jpg      e.g. Pasta.jpg, Banana Bread.jpg
const fs = require('fs');
const path = require('path');

const LOCAL_DIR = path.join(__dirname, 'stock-images');
const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

const profiles = {
  User1: 'https://randomuser.me/api/portraits/men/32.jpg',
  User2: 'https://randomuser.me/api/portraits/women/44.jpg',
  randomuser123: 'https://randomuser.me/api/portraits/men/75.jpg',
  ChefMaria: 'https://randomuser.me/api/portraits/women/68.jpg',
  BakerBen: 'https://randomuser.me/api/portraits/men/12.jpg',
  VeganVicky: 'https://randomuser.me/api/portraits/women/26.jpg',
  SpicyShah: 'https://randomuser.me/api/portraits/men/54.jpg',
};
const recipes = {
  'Pasta': 'pasta', 'Pizza': 'pizza', 'Secret Sauce': 'sauce', 'Roast Potatoes': 'potatoes',
  'Banana Bread': 'banana', 'Apple Pie': 'pie', 'Chicken Curry': 'curry',
  'Vegetable Stir Fry': 'vegetables', 'Chocolate Brownies': 'brownie',
  "Grandma's Soup": 'soup', 'Guacamole': 'guacamole',
};

const esc = (s) => s.replace(/'/g, "''");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function fromLocal(name) {
  for (const ext of Object.keys(MIME)) {
    const file = path.join(LOCAL_DIR, name + ext);
    if (fs.existsSync(file)) {
      const buf = fs.readFileSync(file);
      return { type: MIME[ext], hex: buf.toString('hex'), kb: Math.round(buf.length / 1024), src: 'local file' };
    }
  }
  return null;
}

async function download(url) {
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const type = (res.headers.get('content-type') || 'image/jpeg').split(';')[0];
      const buf = Buffer.from(await res.arrayBuffer());
      return { type, hex: buf.toString('hex'), kb: Math.round(buf.length / 1024), src: 'downloaded' };
    } catch (e) {
      lastErr = e;
      console.log(`  try ${attempt}/3 failed for ${url}: ${e.cause?.code || e.message}`);
      await sleep(1500);
    }
  }
  throw lastErr;
}

let mainDown = false; // once the recipe-photo site has failed, skip straight to the fallback

async function get(name, url, fallbackUrl) {
  const local = fromLocal(name);
  if (local) return local;
  try {
    if (fallbackUrl && mainDown) throw new Error('main source is down');
    return await download(url);
  } catch {
    if (fallbackUrl) {
      mainDown = true;
      try {
        console.log('  main source failed, using a random fallback photo instead');
        const img = await download(fallbackUrl);
        return { ...img, src: 'fallback photo' };
      } catch { /* fall through to the message below */ }
    }
    console.error(`\nCould not download "${name}". Save any picture as db/stock-images/${name}.jpg and run again.`);
    process.exit(1);
  }
}

(async () => {
  let sql = 'USE dishIT_db;\n\n-- Profile pictures\n';
  for (const [username, url] of Object.entries(profiles)) {
    const img = await get(username, url);
    console.log(`user ${username}: ${img.kb} KB (${img.src})`);
    sql += `UPDATE users SET profile_picture_data = UNHEX('${img.hex}'), profile_picture_type = '${img.type}' WHERE username = '${esc(username)}';\n`;
  }
  sql += '\n-- Recipe photos (one thumbnail per recipe)\n';
  let n = 1;
  for (const [title, word] of Object.entries(recipes)) {
    const img = await get(title, `https://loremflickr.com/600/400/${word}?lock=${n}`, `https://picsum.photos/seed/dishit${n}/600/400`);
    n++;
    console.log(`recipe ${title}: ${img.kb} KB (${img.src})`);
    sql += `INSERT INTO recipe_photos (recipe_id, photo_data, photo_type, is_thumbnail)\n` +
           `SELECT id, UNHEX('${img.hex}'), '${img.type}', TRUE FROM recipes WHERE title = '${esc(title)}';\n`;
  }
  const out = path.join(__dirname, 'init', '04_stock_images_blob.sql');
  fs.writeFileSync(out, sql);
  console.log(`\nWrote ${out} (${Math.round(sql.length / 1024)} KB)`);
})();
