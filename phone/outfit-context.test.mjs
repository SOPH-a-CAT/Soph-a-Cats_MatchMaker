import test from 'node:test';import assert from 'node:assert/strict';import {checkContext} from './outfit-context.mjs';
test('temperature parsing accepts units, signs and decimals',()=>{
 for(const value of ['30F','-10c','20 °C','+32.5 F'])assert.equal(checkContext(value,'School').weatherError,'');
 for(const value of ['30','hot','20K','999F'])assert.match(checkContext(value,'School').weatherError,/Weather not found/);
 assert.equal(checkContext().eventError,'');assert.equal(checkContext('','Birthday party').event,'Party');
 for(const value of ['random garbage','constructor','__proto__'])assert.match(checkContext('',value).eventError,/Occasion not found/);
});
