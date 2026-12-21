// Only seed a new process-local database. Never reuse a configured MongoDB.
const {MongoMemoryServer} = require('mongodb-memory-server-core');
const run = require('node:util').promisify(require('node:child_process').execFile);
async function main(){
  const mongo = await MongoMemoryServer.create({instance:{ip:'127.0.0.1',args:['--wiredTigerCacheSizeGB','0.25']}});
  process.env.MONGODB_URI = mongo.getUri('showcase');
  process.env.PUBLIC_DEMO = 'true';
  process.env.JWT_SECRET = require('node:crypto').randomBytes(48).toString('hex');
  await run(process.execPath,['dist/utils/seed.js'],{env:process.env,timeout:30000});
  require('./dist/index.js');
}
main().catch(err=>{ console.error(err.message); process.exit(1); });
