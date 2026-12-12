// Static entry points return HTTP 200 even when opened from a shared link.
// The custom 404 also mounts the SPA for locally generated account IDs.
import { readFile, writeFile, mkdir, readdir, copyFile } from 'node:fs/promises'

const routes = new Set([
  'dashboard','challenges','trade','analytics','profile','cart','competitions','leaderboard','help',
  'leaderboard/payouts','leaderboard/points','site','site/faq','site/rules','site/support',
  'site/transparency','site/developers','site/docs','site/docs/bot','site/developers/javascript-sdk','site/developers/python-sdk',
  'site/max','site/brand','site/facts','site/grant','site/builders','site/changelog','site/hiring','site/learn','site/blog',
  'site/terms','site/affiliate-terms','site/privacy','site/cookie-notice','site/funded-terms','site/risk-disclaimer','site/universe',
  'site/learn/perps-prop-firms-for-futures-traders',
])
for (const section of ['account','purchases','payouts','certificates','referrals','connections','security','developer','preferences','general','trading']) routes.add('settings/'+section)
for (const id of ['AG-2510','AG-5020','AG-5030']) {
  for (const path of ['accounts/','trade/','a/']) routes.add(path+id)
  for (const tab of ['analytics','orders','trades']) routes.add('a/'+id+'/'+tab)
}
const folder = 'src/publicSite/faq/data/'
for (const file of await readdir(folder)) {
  const collection=JSON.parse(await readFile(folder+file,'utf8'))
  const path='site'+collection.path
  routes.add(path)
  for (const group of collection.groups) for (const a of group.articles) routes.add(path+'/'+a.slug)
}
for (const path of routes) {
  await mkdir('dist/'+path,{recursive:true})
  await copyFile('dist/index.html','dist/'+path+'/index.html')
}
await copyFile('dist/index.html','dist/404.html')
await writeFile('dist/.nojekyll','')
console.log('Generated '+routes.size+' static entry points and a dynamic route fallback.')
