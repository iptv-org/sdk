import type { LanguageData } from '../types'
import store from '../store'

export class Language {
  /** Language name */
  #name: string
  /** [ISO 639-3](https://en.wikipedia.org/wiki/ISO_639-3) code of the language */
  code: string

  constructor(data: LanguageData) {
    this.#name = data.name || ''
    this.code = data.code || ''
  }

  get name(): string {
    return store.i18n.t(`languages:${this.code}/name`, {
      defaultValue: this.#name
    })
  }

  /** @returns JSON version of all data */
  toJSON(): string {
    return JSON.stringify(this.toObject())
  }

  /** @returns JS object with all data */
  toObject(): LanguageData {
    return {
      name: this.name,
      code: this.code
    }
  }
}
