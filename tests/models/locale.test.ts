import { beforeAll, describe, expect, test } from 'vitest'
import { DataManager } from '../../src/core/dataManager'
import { Locale } from '../../src/models'

let locale: Locale

describe('Locale', () => {
  beforeAll(async () => {
    const dataManager = new DataManager({ dataDir: './tests/__data__/input/data' })
    await dataManager.loadFromDisk()
    dataManager.processData()

    const data = dataManager.getProcessedData()
    locale = data.locales.first()
  })

  test('code', () => {
    expect(locale.code).toBe('zh-Hant-HK')
  })

  test('name', () => {
    expect(locale.name).toBe('Chinese (Traditional - Hong Kong)')
  })

  test('language', () => {
    expect(locale.language).toBe('zho')
  })

  test('country', () => {
    expect(locale.country).toBe('HK')
  })

  test('script', () => {
    expect(locale.script).toBe('Hant')
  })

  test('namespaces', () => {
    expect(locale.namespaces[0]).toBe('categories')
    expect(locale.namespaces[1]).toBe('regions')
  })

  test('toObject()', () => {
    expect(locale.toObject()).toMatchObject({
      code: 'zh-Hant-HK',
      name: 'Chinese (Traditional - Hong Kong)',
      language: 'zho',
      country: 'HK',
      script: 'Hant',
      namespaces: ['categories', 'regions', 'channels']
    })
  })
})
