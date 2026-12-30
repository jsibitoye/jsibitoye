import test from 'node:test';
import assert from 'node:assert/strict';
import nw from '../static/network-workbench.js';
import speed from '../static/speed-engine.js';
test('measurement arithmetic, failure handling, jitter and sample median',()=>{
  assert.equal(speed.median([7,3,5,1]),4);
  assert.equal(speed.median([]),null);
  assert.equal(speed.jitter([10,20,15]),7.5);
  assert.equal(speed.jitter([10,null,15]),null);
  assert.equal(speed.jitter([10]),null);
  const full=speed.summarize([10,20,15,15],[{bytes:speed.payloadBytes,ms:1000},{bytes:speed.payloadBytes,ms:2000}]);
  assert.equal(full.latency,15);assert.equal(full.download,12.582912);
  assert.equal(full.probeSuccess,4);assert.equal(full.downloadSuccess,2);
  const partial=speed.summarize([10,null,null,20],[null,{bytes:20,ms:100},{bytes:speed.payloadBytes,ms:0}]);
  assert.equal(partial.jitter,null);assert.equal(partial.download,null);assert.equal(partial.probeSuccess,2);
});
test('valid IPv4 special ranges and ordinary unicast',()=>{
  for(const [address,scope] of [['0.0.0.0','Unspecified'],['127.0.0.1','Loopback'],['10.1.2.3','Private network'],['172.31.0.1','Private network'],['172.32.0.1','Other unicast address'],['192.168.0.1','Private network'],['100.64.0.1','Shared address space'],['100.128.0.1','Other unicast address'],['169.254.1.1','Link-local'],['192.0.2.1','Documentation'],['198.19.1.1','Benchmarking'],['224.2.3.4','Multicast'],['255.255.255.255','Limited broadcast']])assert.equal(nw.classifyAddress(address).scope,scope,address);
});
test('IPv6 canonical notation and special ranges',()=>{
  const ip=nw.classifyAddress('2001:0DB8:0:0:0:0:0:0024');
  assert.equal(ip.address,'2001:db8::24');assert.equal(ip.expanded,'2001:0db8:0000:0000:0000:0000:0000:0024');assert.equal(ip.scope,'Documentation');
  for(const [address,scope] of [['::','Unspecified'],['::1','Loopback'],['::ffff:192.0.2.1','IPv4-mapped address'],['fd00::1','Unique local'],['fe80::1','Link-local'],['ff02::1','Multicast'],['3fff::1','Documentation'],['2001:2::1','Benchmarking'],['2001:4860::1','Global-unicast range']])assert.equal(nw.classifyAddress(address).scope,scope,address);
});
test('strict single-address validation',()=>{
  for(const invalid of ['','192.168.001.1','1.2.3','0x7f.0.0.1','256.0.0.1','192.0.2.0/24','https://192.0.2.1','2001::db8::1','fe80::1%eth0','[::1]','::ffff:192.0.2.999','192.0.2.1\n192.0.2.2'])assert.throws(()=>nw.classifyAddress(invalid),undefined,invalid);
});
test('exercise event limit, selected and pending safeguards, synthetic-only result',()=>{
  const result=nw.exercise('alert',8,['authorization','data']);
  assert.equal(result.events.length,8);assert.equal(result.checked.length,2);assert.equal(result.pending.length,2);assert.equal(result.tasks.length,3);
  assert.equal(result.events[0].time,'09:00:00Z');assert.ok(result.events.every(e=>e.source==='Synthetic lab record'));
  assert.throws(()=>nw.exercise('unsupported',4,[]));
  assert.throws(()=>nw.exercise('alert',200,[]));
});
