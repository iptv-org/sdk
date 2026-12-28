import type { ChannelData, ChannelSearchableData } from '../types/channel'
import type { BroadcastAreaLocation } from './broadcastAreaLocation'
import type { BlocklistRecord } from './blocklistRecord'
import { Collection } from '@freearhey/core'
import type { Category } from './category'
import type { Language } from './language'
import type { Timezone } from './timezone'
import type { Country } from './country'
import type { Stream } from './stream'
import type { Guide } from './guide'
import type { Feed } from './feed'
import type { Logo } from './logo'
import store from '../store'
import type { Locale } from './locale'

export class Channel {
  /** Unique channel ID */
  id: string
  /** Full name of the channel */
  #name: string
  /** List of alternative channel names */
  alt_names: string[]
  /** Name of the network operating the channel */
  network: string | null
  /** List of channel owners */
  owners: string[]
  /** Country code from which the broadcast is transmitted ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)) */
  country: string
  /** List of categories to which this channel belongs */
  categories: string[]
  /** Indicates whether the channel broadcasts adult content */
  is_nsfw: boolean
  /** Launch date of the channel (`YYYY-MM-DD`) */
  launched: string | null
  /** Date on which the channel closed (`YYYY-MM-DD`) */
  closed: string | null
  /** The ID of the channel that this channel was replaced by */
  replaced_by: string | null
  /** Official website URL */
  website: string | null

  constructor(data: ChannelData) {
    this.id = data.id || ''
    this.#name = data.name || ''
    this.alt_names = data.alt_names || []
    this.network = data.network || null
    this.owners = data.owners || []
    this.country = data.country || ''
    this.categories = data.categories || []
    this.is_nsfw = data.is_nsfw || false
    this.launched = data.launched || null
    this.closed = data.closed || null
    this.replaced_by = data.replaced_by || null
    this.website = data.website || null
  }

  get name(): string {
    return store.i18n.t(`channels:${this.id}/name`, {
      defaultValue: this.#name
    })
  }

  /** @returns `true` if the channel is marked as "closed" */
  isClosed(): boolean {
    return !!this.closed || !!this.replaced_by
  }

  /** @returns `true` if the channel is on the blocklist */
  isBlocked(): boolean {
    return this.getBlocklistRecords().isNotEmpty()
  }

  /** @returns Country from which the channel is broadcasting */
  getCountry(): Country | undefined {
    return store.countriesKeyByCode.get(this.country)
  }

  /** @returns List of all categories of the channel */
  getCategories(): Collection<Category> {
    const categories = new Collection<Category>()
    this.categories.forEach((id: string) => {
      const category = store.categoriesKeyById.get(id)
      if (category) categories.add(category)
    })

    return categories
  }

  /** @returns List of all feeds of the channel */
  getFeeds(): Collection<Feed> {
    return new Collection(store.feedsGroupedByChannel.get(this.id))
  }

  /** @returns Main feed of the channel */
  getMainFeed(): Feed | undefined {
    return this.getFeeds().find((feed: Feed) => feed.is_main)
  }

  /** @returns List of broadcast area codes of the channel */
  getBroadcastAreaCodes(): Collection<string> {
    const broadcastAreaCodes = new Collection<string>()
    this.getFeeds().forEach((feed: Feed) => {
      broadcastAreaCodes.concat(feed.getBroadcastAreaCodes())
    })

    return broadcastAreaCodes.uniqBy((code: string) => code)
  }

  /** @returns List of broadcast area locations of the channel */
  getBroadcastAreaLocations(): Collection<BroadcastAreaLocation> {
    const broadcastAreaLocations = new Collection<BroadcastAreaLocation>()
    this.getFeeds().forEach((feed: Feed) => {
      broadcastAreaLocations.concat(feed.getBroadcastAreaLocations())
    })

    return broadcastAreaLocations.uniqBy((location: BroadcastAreaLocation) => location.code)
  }

  /** @returns List of all languages in which the channel is broadcast */
  getLanguages(): Collection<Language> {
    const languages = new Collection<Language>()
    this.getFeeds().forEach((feed: Feed) => {
      languages.concat(feed.getLanguages())
    })

    return languages.uniqBy((language: Language) => language.code)
  }

  /** @returns List of all timezones in which the channel is broadcast */
  getTimezones(): Collection<Timezone> {
    const timezones = new Collection<Timezone>()
    this.getFeeds().forEach((feed: Feed) => {
      timezones.concat(feed.getTimezones())
    })

    return timezones.uniqBy((timezone: Timezone) => timezone.id)
  }

  /** @returns List of all video formats in which the channel is broadcast */
  getVideoFormats(): Collection<string> {
    const formats = new Collection<string>()
    this.getFeeds().forEach((feed: Feed) => {
      formats.add(feed.format)
    })

    return formats.uniq()
  }

  /** @returns List of all available logos for the channel */
  getLogos(): Collection<Logo> {
    return new Collection(store.logosGroupedByChannel.get(this.id))
  }

  /** @returns List of all available streams for the channel */
  getStreams(): Collection<Stream> {
    return new Collection(store.streamsGroupedByChannel.get(this.id))
  }

  /** @returns List of all available guides for the channel */
  getGuides(): Collection<Guide> {
    return new Collection(store.guidesGroupedByChannel.get(this.id))
  }

  /** @returns List of records in the blocklist associated with the channel */
  getBlocklistRecords(): Collection<BlocklistRecord> {
    return new Collection<BlocklistRecord>(store.blocklistRecordsGroupedByChannel.get(this.id))
  }

  #collectStrings(
    key: string,
    defaultValue?: string | string[] | null,
    translationMap?: Map<string, string[]>
  ): string[] {
    if (translationMap) {
      const translated = translationMap.get(key)
      if (!defaultValue) return translated ? [...translated] : []
      const initial = Array.isArray(defaultValue) ? defaultValue : [defaultValue]
      return translated && translated.length > 0
        ? Array.from(new Set([...initial, ...translated]))
        : initial
    }

    const initial = Array.isArray(defaultValue) ? defaultValue : defaultValue ? [defaultValue] : []
    const values = new Set<string>(initial)

    const colonIdx = key.indexOf(':')
    const resources = store.i18n?.store?.data as
      | Record<string, Record<string, Record<string, unknown>>>
      | undefined
    if (colonIdx !== -1 && resources) {
      const ns = key.slice(0, colonIdx)
      const entryKey = key.slice(colonIdx + 1)

      for (const localeCode of Object.keys(resources)) {
        const translated = resources[localeCode]?.[ns]?.[entryKey]
        if (!translated) continue

        if (Array.isArray(translated)) {
          for (let i = 0; i < translated.length; i++) {
            if (translated[i]) values.add(String(translated[i]))
          }
        } else if (typeof translated === 'string') {
          values.add(translated)
        }
      }
    }

    return Array.from(values)
  }

  /** @returns Data used to search for the channel */
  getSearchable(): ChannelSearchableData {
    const names = this.#collectStrings(`channels:${this.id}/name`, this.#name)
    const altNames = this.#collectStrings(`channels:${this.id}/alt_names`, this.alt_names)
    const networks = this.#collectStrings(`channels:${this.id}/network`, this.network)
    const owners = this.#collectStrings(`channels:${this.id}/owners`, this.owners)

    const categories = this.getCategories()
    const categoryNames = new Collection<string>()
    categories.forEach((category: Category) => {
      this.#collectStrings(`categories:${category.id}/name`, category.name).forEach(name => {
        categoryNames.add(name)
      })
    })

    const languages = this.getLanguages()
    const languageCodes = languages
      .map<string>((language: Language) => language.code)
      .filter(Boolean)
      .uniq()
    const languageNames = new Collection<string>()
    languages.forEach((language: Language) => {
      this.#collectStrings(`languages:${language.code}/name`, language.name).forEach(name => {
        languageNames.add(name)
      })
    })

    const timezones = this.getTimezones()
    const timezoneIds = timezones
      .map<string>((timezone: Timezone) => timezone.id)
      .filter(Boolean)
      .uniq()

    const streams = this.getStreams()
    const streamUrls = streams
      .map<string>((stream: Stream) => stream.url)
      .filter(Boolean)
      .uniq()
    const streamTitles = streams
      .map<string>((stream: Stream) => stream.title)
      .filter(Boolean)
      .uniq()

    const feeds = this.getFeeds()
    const feedNames = new Collection<string>()
    feeds.forEach((feed: Feed) => {
      this.#collectStrings(`feeds:${feed.channel}/${feed.id}/name`, feed.name).forEach(name => {
        feedNames.add(name)
      })
    })
    const feedAltNames = new Collection<string>()
    this.getFeeds().forEach((feed: Feed) => {
      feedAltNames.concat(new Collection(feed.alt_names))
    })

    feedAltNames.uniq()

    const videoFormats = this.getVideoFormats()

    const logos = this.getLogos()
    const logoUrls = logos
      .map<string>((logo: Logo) => logo.url)
      .filter(Boolean)
      .uniq()

    const guides = this.getGuides()
    const guideSiteNames = guides
      .map<string>((guide: Guide) => guide.site_name)
      .filter(Boolean)
      .uniq()
    const guideSites = guides
      .map<string>((guide: Guide) => guide.site)
      .filter(Boolean)
      .uniq()

    const streamIds = feeds
      .map<string>((feed: Feed) => feed.getStreamId())
      .filter(Boolean)
      .uniq()

    const broadcastAreaCodes = this.getBroadcastAreaCodes()
    const broadcastAreaNames = new Collection<string>()
    const nsMap: Record<string, string> = {
      r: 'regions',
      c: 'countries',
      s: 'subdivisions',
      ct: 'cities'
    }
    this.getBroadcastAreaLocations().forEach((location: BroadcastAreaLocation) => {
      const [prefix, code] = location.code.split('/')
      const ns = nsMap[prefix]
      const defaultName = location.getName()
      if (ns && code) {
        this.#collectStrings(`${ns}:${code}/name`, defaultName).forEach(name => {
          broadcastAreaNames.add(name)
        })
      } else if (defaultName) {
        broadcastAreaNames.add(defaultName)
      }
    })

    const country = this.getCountry()
    const countryName = country
      ? this.#collectStrings(`countries:${country.code}/name`, country.name)
      : []

    return {
      id: this.id,
      name: names,
      alt_names: altNames,
      alt_name: altNames,
      network: networks,
      owner: owners,
      owners: owners,
      country: this.country,
      category: this.categories,
      categories: this.categories,
      launched: this.launched || '',
      closed: this.closed || '',
      replaced_by: this.replaced_by || '',
      website: this.website || '',
      is_nsfw: this.is_nsfw,
      is_closed: this.isClosed(),
      is_blocked: this.isBlocked(),
      feeds: feeds.count(),
      logos: logos.count(),
      streams: streams.count(),
      guides: guides.count(),
      language: languageCodes.all(),
      languages: languageCodes.all(),
      format: videoFormats.all(),
      formats: videoFormats.all(),
      timezone: timezoneIds.all(),
      timezones: timezoneIds.all(),
      broadcast_area: broadcastAreaCodes.all(),
      _categoryNames: categoryNames.uniq().all(),
      _languageNames: languageNames.uniq().all(),
      _countryName: countryName,
      _guideSites: guideSites.all(),
      _guideSiteNames: guideSiteNames.all(),
      _streamTitles: streamTitles.all(),
      _streamUrls: streamUrls.all(),
      _streamIds: streamIds.all(),
      _feedNames: feedNames.uniq().all(),
      _feedAltNames: feedAltNames.all(),
      _logoUrls: logoUrls.all(),
      _broadcastAreaNames: broadcastAreaNames.uniq().all()
    }
  }

  /** @returns JSON version of all data */
  toJSON(): string {
    return JSON.stringify(this.toObject())
  }

  /** @returns JS object with all data */
  toObject(): ChannelData {
    return {
      id: this.id,
      name: this.name,
      alt_names: this.alt_names,
      network: this.network,
      owners: this.owners,
      country: this.country,
      categories: this.categories,
      is_nsfw: this.is_nsfw,
      launched: this.launched,
      closed: this.closed,
      replaced_by: this.replaced_by,
      website: this.website
    }
  }
}
