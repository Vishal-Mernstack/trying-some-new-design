import test from 'node:test'
import assert from 'node:assert/strict'
import { deliveryFrame, clamp01 } from '../src/utils/deliveryMotion.ts'
test('delivery stages are ordered, clamped and reversible', () => {
  assert.equal(clamp01(-2), 0)
  assert.equal(clamp01(3), 1)
  assert.equal(deliveryFrame(0).stage, 'approach')
  assert.equal(deliveryFrame(.4).stage, 'offer')
  assert.equal(deliveryFrame(.65).stage, 'deliver')
  assert.equal(deliveryFrame(1).stage, 'read')
  assert.equal(deliveryFrame(0).readable, false)
  assert.equal(deliveryFrame(.77).readable, true)
  assert.equal(deliveryFrame(1).noteOpacity, 1)
  assert.equal(deliveryFrame(1).sceneOpacity, 0)
  assert.deepEqual(deliveryFrame(.4), deliveryFrame(.4))
})
test('handoff fades in the note monotonically without overrun', () => {
  let previous = deliveryFrame(0)
  for (let i = 1; i <= 100; i++) {
    const current = deliveryFrame(i / 100)
    assert.ok(current.noteOpacity >= previous.noteOpacity)
    assert.ok(current.sceneOpacity <= previous.sceneOpacity)
    assert.ok(current.noteOpacity >= 0 && current.noteOpacity <= 1)
    previous = current
  }
})
