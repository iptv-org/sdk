import type { ChannelSearchableData } from '../types/channel'
import type { ProcessedData } from '../types/dataProcessor'
import { Collection, Dictionary } from '@freearhey/core'
import { SearchEngine } from './searchEngine'
import { DataManager } from './dataManager'
import { Channel, Locale } from '../models'
import { isNode } from '../utils'
import store from '../store'

export class Client {
  #dataManager: DataManager
  #channelsKeyById?: Dictionary<Channel>
  #searchIndex: any

  constructor(options?: { dataDir?: string; locale?: string }) {
    const dataDir = options ? options.dataDir : undefined

    this.#dataManager = new DataManager({ dataDir })
    store.locale = options && options.locale ? options.locale : 'en'
  }

  async load() {
    if (isNode()) {
      await this.#dataManager.downloadToDisk()
      await this.#dataManager.loadFromDisk()
    } else {
      await this.#dataManager.downloadToMemory()
      this.#dataManager.loadFromMemory()
    }

    this.#dataManager.processData()

    const processedData = this.getData()
    if (!processedData) return

    this.#channelsKeyById = processedData.channels.keyBy((channel: Channel) => channel.id)
    this.#buildSearchIndex()
  }

  async setLocale(locale: string) {
    store.locale = locale
    if (store.i18n) {
      await store.i18n.changeLanguage(locale)
    }
  }

  #buildSearchIndex() {
    const channels = this.getData()?.channels
    if (!channels) return

    const translationMap = this.#buildTranslationMap()
    const searchableData = channels.map((channel: Channel) => channel.getSearchable(translationMap))
    this.#searchIndex = SearchEngine.createIndex<ChannelSearchableData>(searchableData.all())
  }

  #buildTranslationMap(): Map<string, string[]> {
    const map = new Map<string, Set<string>>()
    const resources = store.i18n?.store?.data
    if (!resources) return new Map()

    for (const localeCode of Object.keys(resources)) {
      const namespaces = resources[localeCode]
      if (!namespaces) continue

      for (const ns of Object.keys(namespaces)) {
        const entries = namespaces[ns]
        if (!entries) continue

        for (const entryKey of Object.keys(entries)) {
          const val = entries[entryKey]
          if (!val) continue

          const fullKey = `${ns}:${entryKey}`
          let set = map.get(fullKey)
          if (!set) {
            set = new Set<string>()
            map.set(fullKey, set)
          }

          if (Array.isArray(val)) {
            for (let i = 0; i < val.length; i++) {
              if (val[i]) set.add(String(val[i]))
            }
          } else if (typeof val === 'string') {
            set.add(val)
          }
        }
      }
    }

    const result = new Map<string, string[]>()
    map.forEach((set, key) => result.set(key, Array.from(set)))
    return result
  }

  getData(): ProcessedData {
    return this.#dataManager.getProcessedData()
  }

  searchChannels(query: string): Collection<Channel> {
    if (!this.#searchIndex || !this.#channelsKeyById) return new Collection<Channel>()

    const results = this.#searchIndex.search(query)

    const channels = new Collection<Channel>()
    results.forEach((data: ChannelSearchableData) => {
      if (!this.#channelsKeyById) return
      const channel = this.#channelsKeyById.get(data.id)
      if (channel) channels.add(channel)
    })

    return channels
  }
}
