'use strict';
// A lockfile alone cannot detect an old or added copy under assets/vendor.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const vendor=path.resolve(__dirname,'../../assets/vendor');
const manifest=require('./bundles.json');
const {dependencies}=require('./package.json');
const {packages}=require('./package-lock.json');
const scripts=fs.readdirSync(vendor,{recursive:true}).filter(f=>/\.[cm]?js$/i.test(f)).map(f=>f.split(path.sep).join('/'));
assert.deepEqual(scripts.sort(),Object.keys(manifest).sort(),'Update inventory for every vendored script');
for(const [file,{name,version,sha256}] of Object.entries(manifest)){
  assert.equal(dependencies[name],version,file);
  assert.equal(packages['node_modules/'+name]?.version,version,file);
  const bytes=fs.readFileSync(path.join(vendor,file),'utf8').replace(/\r\n/g,'\n');
  assert.equal(createHash('sha256').update(bytes).digest('hex'),sha256,'Review changed bundle before updating its checksum: '+file);
}
console.log('Verified '+scripts.length+' JavaScript bundles against the audit inventory.');
