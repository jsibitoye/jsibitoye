import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto,createHash} from 'node:crypto';
import fi from '../static/file-integrity.js';
const {digest,normalizeExpected,validateFiles,compareFiles,duplicateGroups,LIMITS}=fi;
const text=new TextEncoder();
test('native SHA-2 known digests and UTF-8 bytes', async()=>{
  for(const algorithm of ['SHA-256','SHA-384','SHA-512']){
    for(const input of ['', 'abc', 'é\r\n🔑']){
      const bytes=text.encode(input);
      assert.equal(await digest(bytes,algorithm,webcrypto),createHash(algorithm.toLowerCase().replace('-','')).update(bytes).digest('hex'));
    }
  }
  await assert.rejects(digest(text.encode('abc'),'MD5',webcrypto),/Unsupported/);
});
test('expected checksum formats and malformed input', () => {
  const valid='a'.repeat(64);
  assert.equal(normalizeExpected(' '+valid.toUpperCase()+'  file.txt ','SHA-256'),valid);
  assert.equal(normalizeExpected(valid+' *file.txt','SHA-256'),valid);
  assert.equal(normalizeExpected('','SHA-256'),'');
  for(const bad of ['abc',valid+'\n'+valid,'g'.repeat(64),valid+'more',valid+'\nfile.txt'])assert.throws(()=>normalizeExpected(bad,'SHA-256'));
  assert.throws(()=>normalizeExpected(valid,'SHA-512'));
});
test('batch limits and duplicate detection',()=>{
  assert.doesNotThrow(()=>validateFiles([{size:LIMITS.file}]));
  assert.throws(()=>validateFiles([]));assert.throws(()=>validateFiles([{size:LIMITS.file+1}]));
  assert.throws(()=>validateFiles(Array.from({length:21},()=>({size:0}))));
  assert.throws(()=>validateFiles(Array.from({length:5},()=>({size:LIMITS.file}))));
  assert.deepEqual([...duplicateGroups([{digest:'x'},{digest:'y'},{digest:'x'}])],['x']);
});
test('byte comparison across chunk boundaries, length mismatch and empty files',async()=>{
  const b=s=>new Blob([s]);
  assert.deepEqual(await compareFiles(b('abcd'),b('abcd'),()=>{},2),{identical:true,offset:null,reason:null});
  assert.deepEqual(await compareFiles(b('abcdef'),b('abcdEf'),()=>{},2),{identical:false,offset:4,reason:'byte'});
  assert.deepEqual(await compareFiles(b('ab'),b('abc'),()=>{},2),{identical:false,offset:2,reason:'length'});
  assert.deepEqual(await compareFiles(b('abc'),b('ax'),()=>{},2),{identical:false,offset:1,reason:'byte'});
  assert.deepEqual(await compareFiles(b(''),b('')), {identical:true,offset:null,reason:null});
  assert.deepEqual(await compareFiles(b(''),b('a')), {identical:false,offset:0,reason:'length'});
  await assert.rejects(compareFiles({size:LIMITS.compare+1},b('')),/2 GiB/);
});
