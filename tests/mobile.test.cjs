const {test}=require('node:test');const assert=require('node:assert/strict');const input=require('../mobile.js');
test('dead zone',()=>assert.equal(input.direction(3,4).right,false));
test('diagonal and radius',()=>{const d=input.direction(100,-100);assert.ok(d.right&&d.up);assert.ok(Math.hypot(d.x,d.y)<=35.00001);});
test('reset',()=>{input.state.left=true;input.reset();assert.equal(input.state.left,false);});
