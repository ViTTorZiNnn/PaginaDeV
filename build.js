// Add an absolute image link for Facebook when Vercel assigns the project a domain.
const fs = require('node:fs');
const file = 'public/index.html';
const host = process.env.VERCEL_ENV === 'production'
  ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  : process.env.VERCEL_URL;
let base = process.env.SITE_URL || (host ? 'https://' + host : '');
if (base) {
  const url = new URL(base);
  if (url.protocol !== 'https:' || url.username || url.password) throw Error('Use an HTTPS site URL');
  const tags = [
    ['og:image',url.origin+'/share.jpg'],['og:image:width','1200'],
    ['og:image:height','630'],['og:image:alt','The Everyday Table — 50 recipes for two']
  ].map(([name,content]) => '<meta property="'+name+'" content="'+content+'">').join('\n');
  const html = fs.readFileSync(file,'utf8').replace(/<meta property="og:image[^>]*>\s*/g,'');
  fs.writeFileSync(file,html.replace('</head>',tags+'\n</head>'));
}
