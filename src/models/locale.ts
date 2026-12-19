import { Collection } from '@freearhey/core'
import type { LocaleData } from '../types'
import type { LocaleNamespace } from './'
import store from '../store'

export class Locale {
  /** [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) code of the locale */
  code: string
  /** Locale name */
  #name: string
  /** [ISO 639-3](https://en.wikipedia.org/wiki/ISO_639-3) code of the language */
  language: string
  /** [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) code of the country */
  country: string | null
  /** [ISO 15924](https://en.wikipedia.org/wiki/ISO_15924) code of the writing script */
  script: string | null
  /** List of available translation namespaces */
  namespaces: string[]

  constructor(data: LocaleData) {
    this.code = data.code
    this.#name = data.name
    this.language = data.language
    this.country = data.country || null
    this.script = data.script || null
    this.namespaces = data.namespaces || []
  }

  get name(): string {
    return store.i18n.t(`locales:${this.code}/name`, {
      defaultValue: this.#name
    })
  }

  /** @returns List of loaded translation namespaces for the locale */
  getNamespaces(): Collection<LocaleNamespace> {
    const namespaces = store.localeNamespacesGroupedByLocale.get(this.code) || []

    return new Collection<LocaleNamespace>(namespaces)
  }

  /** @returns Translation strings grouped by namespace */
  getResources(): Record<string, Record<string, string>> {
    const resources: Record<string, Record<string, string>> = {}
    this.getNamespaces().forEach((ns: LocaleNamespace) => {
      resources[ns.name] = ns.getStrings()
    })

    return resources
  }

  /** @returns JSON version of all data */
  toJSON(): string {
    return JSON.stringify(this.toObject())
  }

  /** @returns JS object with all data */
  toObject(): LocaleData {
    return {
      code: this.code,
      name: this.name,
      language: this.language,
      country: this.country,
      script: this.script,
      namespaces: this.namespaces
    }
  }
}
