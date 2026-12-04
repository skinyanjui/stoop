import test from 'node:test';
import assert from 'node:assert/strict';
import { salePhase } from '../src/utils/format.ts';

test('discovery includes a sale from opening until its closing minute', () => {
  const sale = {date:'2026-12-05',start:'08:00',end:'14:00'};
  for (const [day,hour,minute,phase] of [
    [4,12,0,'upcoming'], [5,7,59,'upcoming'], [5,8,0,'open'],
    [5,13,59,'open'], [5,14,0,'ended'], [6,0,0,'ended'],
  ] as const) {
    assert.equal(salePhase(sale,new Date(2026,11,day,hour,minute)),phase);
  }
});
