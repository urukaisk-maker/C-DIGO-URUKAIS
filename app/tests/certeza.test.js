import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularCerteza, estadoSemaforo } from '../js/certeza.js';
test('1. 1 canal con base', () => { const r = calcularCerteza({ senales:['V-04'], hayBase:true }); assert.equal(r.certeza,'baja'); assert.equal(estadoSemaforo(r.certeza),'bone'); });
test('2. 2 canales con base', () => { const r = calcularCerteza({ senales:['V-04','O-01'], hayBase:true }); assert.equal(r.certeza,'media'); assert.equal(estadoSemaforo(r.certeza),'amber'); });
test('3. 3 canales con base', () => { const r = calcularCerteza({ senales:['V-04','O-01','S-08'], hayBase:true }); assert.equal(r.certeza,'alta'); assert.equal(estadoSemaforo(r.certeza),'amber-solid'); });
test('4. 3 canales sin base', () => { const r = calcularCerteza({ senales:['V-04','O-01','S-08'], hayBase:false }); assert.equal(r.certeza,'baja'); });
test('5. 0 canales', () => { const r = calcularCerteza({ senales:[], hayBase:true }); assert.equal(r.certeza,'baja'); });
test('6. 2 canales sin base', () => { const r = calcularCerteza({ senales:['V-04','O-01'], hayBase:false }); assert.equal(r.certeza,'baja'); });
