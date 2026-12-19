import { Collection, Dictionary } from '@freearhey/core'
import i18next, { type i18n } from 'i18next'
import type { Store } from './types/store'
import type {
  Category,
  Channel,
  City,
  Country,
  Feed,
  Language,
  Locale,
  Region,
  Subdivision,
  Timezone,
  BlocklistRecord,
  Guide,
  Logo,
  Stream,
  LocaleNamespace
} from './models'

const store: Store = {
  blocklistRecordsGroupedByChannel: new Dictionary<BlocklistRecord[]>(),
  categoriesKeyById: new Dictionary<Category>(),
  channelsGroupedByCountry: new Dictionary<Channel[]>(),
  channelsKeyById: new Dictionary<Channel>(),
  citiesKeyByCode: new Dictionary<City>(),
  countriesKeyByCode: new Dictionary<Country>(),
  feedsGroupedByChannel: new Dictionary<Feed[]>(),
  feedsKeyByStreamId: new Dictionary<Feed>(),
  guidesGroupedByChannel: new Dictionary<Guide[]>(),
  guidesGroupedByStreamId: new Dictionary<Guide[]>(),
  languagesKeyByCode: new Dictionary<Language>(),
  localesKeyByCode: new Dictionary<Locale>(),
  logosGroupedByChannel: new Dictionary<Logo[]>(),
  logosGroupedByStreamId: new Dictionary<Logo[]>(),
  regionsKeyByCode: new Dictionary<Region>(),
  streamsGroupedByChannel: new Dictionary<Stream[]>(),
  streamsGroupedById: new Dictionary<Stream[]>(),
  subdivisionsKeyByCode: new Dictionary<Subdivision>(),
  timezonesKeyById: new Dictionary<Timezone>(),
  localeNamespacesGroupedByLocale: new Dictionary<LocaleNamespace[]>(),
  blocklist: new Collection<BlocklistRecord>(),
  categories: new Collection<Category>(),
  channels: new Collection<Channel>(),
  cities: new Collection<City>(),
  countries: new Collection<Country>(),
  feeds: new Collection<Feed>(),
  guides: new Collection<Guide>(),
  languages: new Collection<Language>(),
  locales: new Collection<Locale>(),
  logos: new Collection<Logo>(),
  regions: new Collection<Region>(),
  streams: new Collection<Stream>(),
  subdivisions: new Collection<Subdivision>(),
  timezones: new Collection<Timezone>(),
  localeNamespaces: new Collection<LocaleNamespace>(),
  i18n: i18next.createInstance(),
  locale: 'en'
}

export default store
