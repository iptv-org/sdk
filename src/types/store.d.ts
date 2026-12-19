import { type i18n } from 'i18next'

export type Store = {
  blocklistRecordsGroupedByChannel: Dictionary<BlocklistRecord[]>
  categoriesKeyById: Dictionary<Category>
  channelsGroupedByCountry: Dictionary<Channel[]>
  channelsKeyById: Dictionary<Channel>
  citiesKeyByCode: Dictionary<City>
  countriesKeyByCode: Dictionary<Country>
  feedsGroupedByChannel: Dictionary<Feed[]>
  feedsKeyByStreamId: Dictionary<Feed>
  guidesGroupedByChannel: Dictionary<Guide[]>
  guidesGroupedByStreamId: Dictionary<Guide[]>
  languagesKeyByCode: Dictionary<Language>
  localesKeyByCode: Dictionary<Locale>
  logosGroupedByChannel: Dictionary<Logo[]>
  logosGroupedByStreamId: Dictionary<Logo[]>
  regionsKeyByCode: Dictionary<Region>
  streamsGroupedByChannel: Dictionary<Stream[]>
  streamsGroupedById: Dictionary<Stream[]>
  subdivisionsKeyByCode: Dictionary<Subdivision>
  timezonesKeyById: Dictionary<Timezone>
  localeNamespacesGroupedByLocale: Dictionary<LocaleNamespace[]>
  blocklist: Collection<BlocklistRecord>
  categories: Collection<Category>
  channels: Collection<Channel>
  cities: Collection<City>
  countries: Collection<Country>
  feeds: Collection<Feed>
  guides: Collection<Guide>
  languages: Collection<Language>
  locales: Collection<Locale>
  logos: Collection<Logo>
  regions: Collection<Region>
  streams: Collection<Stream>
  subdivisions: Collection<Subdivision>
  timezones: Collection<Timezone>
  localeNamespaces: Collection<LocaleNamespace>
  i18n: i18n
  locale: string
}
