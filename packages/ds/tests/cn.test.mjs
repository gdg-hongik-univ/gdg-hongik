import assert from 'node:assert/strict'
import test from 'node:test'
import { cn as gdg } from '../brands/gdg/cn.ts'
import { cn as wow } from '../brands/wow/cn.ts'

test('WOW의 Hero만 공통 글자 크기를 대체한다', () => {
  assert.equal(wow('text-primary text-body2', 'text-hero1'), 'text-primary text-hero1')
  assert.equal(wow('text-hero1', 'text-title1'), 'text-title1')
  assert.equal(gdg('text-primary text-body2', 'text-hero1'), 'text-primary text-body2 text-hero1')
})

for (const [brand, cn] of Object.entries({ gdg, wow })) {
  test(`${brand}에서 글자색과 크기는 각각 병합하고 미등록 단계는 유지한다`, () => {
    assert.equal(
      cn('text-body1 text-blue-500', 'text-body2 text-primary'),
      'text-body2 text-primary',
    )
    assert.equal(cn('text-body2', 'text-unknown1'), 'text-body2 text-unknown1')
    assert.equal(
      cn('text-title1', 'xl:text-body2!', 'xl:text-body1!'),
      'text-title1 xl:text-body1!',
    )
    assert.equal(cn('text-gray-300 text-body2', 'text-[20px]'), 'text-gray-300 text-[20px]')
  })
}
