import type { LocaleNamespaceData } from '../types'
import { Dictionary } from '@freearhey/core'

export class LocaleNamespace {
  /** Locale BCP 47 code */
  locale: string
  /** Namespace name */
  name: string
  /** Key-value dictionary of translated strings */
  strings: Dictionary<string>

  constructor(data: LocaleNamespaceData) {
    this.locale = data.locale
    this.name = data.name
    this.strings = new Dictionary<string>(data.strings)
  }

  /** @returns JS object with all strings */
  getStrings(): Record<string, string> {
    return this.strings.data()
  }

  /** @returns JSON version of all data */
  toJSON(): string {
    return JSON.stringify(this.toObject())
  }

  /** @returns JS object with all data */
  toObject(): LocaleNamespaceData {
    return {
      locale: this.locale,
      name: this.name,
      strings: this.strings.data()
    }
  }
}
