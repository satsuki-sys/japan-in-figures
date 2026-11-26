// Japan in Figures — the numbers behind the site.
// Every figure is an approximate, widely published value for the year shown.
// Sources for each figure are listed on the Data & sources page.
export const SITE = {
  name: 'Japan in Figures',
  tagline: 'Japan, counted. Population, economy, society and health — one page per question.',
  updated: 'November 2026',
  country: 'Japan',
};

export const KPIS = [
  { key: 'population', label: 'Population', value: '123.8m', note: '2024 · down 0.5m on 2023', source: 'Statistics Bureau of Japan' },
  { key: 'gdp', label: 'GDP (nominal)', value: '$4.03tn', note: '2024 · 4th largest economy', source: 'IMF WEO, Oct 2025' },
  { key: 'gdpPerPerson', label: 'GDP per person', value: '$32,500', note: '2024 · nominal', source: 'IMF WEO, Oct 2025' },
  { key: 'life', label: 'Life expectancy', value: '84.0 yrs', note: '2024 · men 81.1, women 87.1', source: 'MHLW' },
  { key: 'unemployment', label: 'Unemployment', value: '2.5%', note: '2024 · seasonally adjusted', source: 'Statistics Bureau of Japan' },
  { key: 'fertility', label: 'Total fertility rate', value: '1.20', note: '2024 · children per woman', source: 'MHLW' },
];

export const FINDINGS = [
  { title: 'A smaller Japan, every year', body: 'Population has fallen every year since 2011 — from 128.1 million in 2010 to 123.8 million in 2024 — and the fall is speeding up: the 2024 drop of about 550,000 was the largest on record.' },
  { title: 'Nearly 3 in 10 are 65 or older', body: '29.3% of the population was aged 65+ in 2024, the highest share in the world. The working-age share (15–64) has slipped to 59.5%, and children under 15 are just 11.2%.' },
  { title: 'More deaths than births, by a wide margin', body: 'In 2024 there were 720,988 births and 1,618,684 deaths — deaths outnumbered births more than two to one, a gap of about 898,000 people.' },
  { title: 'A $4 trillion economy that barely grows', body: 'Real GDP shrank 0.1% in 2024 after 1.9% growth in 2023. Trade ran a ¥5.3 trillion deficit as imports (¥113.1tn) outpaced exports (¥107.9tn).' },
];

// Population, millions, 2010–2024 (Statistics Bureau estimates, 1 Oct each year)
export const POPULATION_SERIES = [
  { year: 2010, value: 128.1 }, { year: 2011, value: 127.8 }, { year: 2012, value: 127.5 },
  { year: 2013, value: 127.3 }, { year: 2014, value: 127.1 }, { year: 2015, value: 126.9 },
  { year: 2016, value: 126.8 }, { year: 2017, value: 126.7 }, { year: 2018, value: 126.5 },
  { year: 2019, value: 126.2 }, { year: 2020, value: 126.1 }, { year: 2021, value: 125.5 },
  { year: 2022, value: 125.0 }, { year: 2023, value: 124.4 }, { year: 2024, value: 123.8 },
];

export const AGE_STRUCTURE_2024 = [
  { group: '0–14 years', share: 11.2, colour: '#2e3a87' },
  { group: '15–64 years', share: 59.5, colour: '#7a86c2' },
  { group: '65+ years', share: 29.3, colour: '#c73e2c' },
];

// Top 10 prefectures by population, 2024 estimates (millions). Density per km², approximate.
export const PREFECTURES = [
  { name: 'Tokyo', capital: 'Shinjuku', region: 'Kanto', population: 14.20, density: 6471, share: 11.5 },
  { name: 'Kanagawa', capital: 'Yokohama', region: 'Kanto', population: 9.24, density: 3827, share: 7.5 },
  { name: 'Osaka', capital: 'Osaka', region: 'Kansai', population: 8.81, density: 4623, share: 7.1 },
  { name: 'Aichi', capital: 'Nagoya', region: 'Chubu', population: 7.52, density: 1456, share: 6.1 },
  { name: 'Saitama', capital: 'Saitama', region: 'Kanto', population: 7.34, density: 1933, share: 5.9 },
  { name: 'Chiba', capital: 'Chiba', region: 'Kanto', population: 6.28, density: 1219, share: 5.1 },
  { name: 'Hyogo', capital: 'Kobe', region: 'Kansai', population: 5.37, density: 640, share: 4.3 },
  { name: 'Hokkaido', capital: 'Sapporo', region: 'Hokkaido', population: 5.12, density: 62, share: 4.1 },
  { name: 'Fukuoka', capital: 'Fukuoka', region: 'Kyushu', population: 5.11, density: 1026, share: 4.1 },
  { name: 'Shizuoka', capital: 'Shizuoka', region: 'Chubu', population: 3.53, density: 454, share: 2.9 },
];

// Economy, 2015–2024. Growth is real GDP change (%); unemployment is annual average (%);
// inflation is CPI change, all items less fresh food (%).
export const ECONOMY_SERIES = {
  growth: [
    { year: 2015, value: 1.6 }, { year: 2016, value: 0.8 }, { year: 2017, value: 1.7 },
    { year: 2018, value: 0.6 }, { year: 2019, value: -0.4 }, { year: 2020, value: -4.2 },
    { year: 2021, value: 2.7 }, { year: 2022, value: 1.0 }, { year: 2023, value: 1.9 },
    { year: 2024, value: -0.1 },
  ],
  unemployment: [
    { year: 2015, value: 3.4 }, { year: 2016, value: 3.1 }, { year: 2017, value: 2.8 },
    { year: 2018, value: 2.4 }, { year: 2019, value: 2.4 }, { year: 2020, value: 2.8 },
    { year: 2021, value: 2.8 }, { year: 2022, value: 2.6 }, { year: 2023, value: 2.6 },
    { year: 2024, value: 2.5 },
  ],
  inflation: [
    { year: 2015, value: 0.8 }, { year: 2016, value: -0.1 }, { year: 2017, value: 0.5 },
    { year: 2018, value: 1.0 }, { year: 2019, value: 0.5 }, { year: 2020, value: -0.1 },
    { year: 2021, value: -0.2 }, { year: 2022, value: 2.5 }, { year: 2023, value: 3.3 },
    { year: 2024, value: 2.7 },
  ],
};

export const SECTORS = [
  { name: 'Services (tertiary)', share: 71.9, note: 'Retail, finance, health, education' },
  { name: 'Industry (secondary)', share: 27.0, note: 'Manufacturing, construction, utilities' },
  { name: 'Agriculture, forestry & fisheries', share: 1.1, note: 'Primary sector' },
];

export const TRADE_2024 = {
  exports: 107.9, imports: 113.1, balance: -5.3, unit: '¥ trillion',
  topExports: 'Cars, semiconductors, machinery, steel',
  topImports: 'Crude oil, LNG, semiconductors, medicines',
};

// Electricity generation mix, FY2023 (approximate shares)
export const ENERGY_MIX = [
  { source: 'LNG', share: 34, colour: '#2e3a87' },
  { source: 'Coal', share: 31, colour: '#4a4a4a' },
  { source: 'Solar', share: 9, colour: '#d9a441' },
  { source: 'Nuclear', share: 9, colour: '#7a86c2' },
  { source: 'Hydro', share: 8, colour: '#4d8a9c' },
  { source: 'Oil', share: 7, colour: '#8a6d4d' },
  { source: 'Other renewables', share: 2, colour: '#6d9c5a' },
];

export const ECONOMY_FACTS = [
  { label: 'Nominal GDP', value: '$4.03 trillion', year: '2024' },
  { label: 'GDP per person', value: '$32,500', year: '2024' },
  { label: 'Real GDP growth', value: '-0.1%', year: '2024' },
  { label: 'Goods exports', value: '¥107.9 trillion', year: '2024' },
  { label: 'Goods imports', value: '¥113.1 trillion', year: '2024' },
  { label: 'Trade balance', value: '−¥5.3 trillion', year: '2024' },
  { label: 'Unemployment rate', value: '2.5%', year: '2024' },
  { label: 'CPI inflation', value: '2.7%', year: '2024' },
  { label: 'Public debt', value: '≈ 255% of GDP', year: '2024' },
  { label: 'Policy rate (BOJ)', value: '0.50%', year: 'Jan 2025' },
];

export const SOCIETY = {
  lifeExpectancy: { total: 84.0, men: 81.1, women: 87.1, year: 2024 },
  fertility: 1.20,
  births: 720988,
  deaths: 1618684,
  naturalChange: -897696,
  marriages: 499999,
  divorces: 187798,
  ageingRate: 29.3,
  households: 59.5,
};

export const BIRTHS_DEATHS = [
  { year: 2015, births: 1005656, deaths: 1290428 },
  { year: 2017, births: 946065, deaths: 1340433 },
  { year: 2019, births: 865239, deaths: 1381093 },
  { year: 2021, births: 811622, deaths: 1439856 },
  { year: 2023, births: 727277, deaths: 1575936 },
  { year: 2024, births: 720988, deaths: 1618684 },
];

export const SOURCES = [
  { name: 'Statistics Bureau of Japan', what: 'Population estimates, labour force survey, consumer prices', url: 'stat.go.jp' },
  { name: 'IMF World Economic Outlook, Oct 2025', what: 'Nominal GDP and GDP per person', url: 'imf.org' },
  { name: 'World Bank', what: 'Development indicators and cross-checks on population and GDP', url: 'worldbank.org' },
  { name: 'Ministry of Health, Labour and Welfare (MHLW)', what: 'Vital statistics: births, deaths, fertility, life expectancy', url: 'mhlw.go.jp' },
  { name: 'Ministry of Finance', what: 'Trade statistics: exports, imports, trade balance', url: 'mof.go.jp' },
  { name: 'Agency for Natural Resources and Energy (ANRE)', what: 'Electricity generation mix, FY2023', url: 'enecho.meti.go.jp' },
  { name: 'United Nations', what: 'World Population Prospects comparisons', url: 'un.org' },
  { name: 'OECD', what: 'Economic surveys and labour market comparisons', url: 'oecd.org' },
  { name: 'Geospatial Information Authority of Japan (GSI)', what: 'Prefecture areas used for density figures', url: 'gsi.go.jp' },
];

export const NAV = [
  { route: 'overview', label: 'Overview' },
  { route: 'population', label: 'Population' },
  { route: 'economy', label: 'Economy' },
  { route: 'society', label: 'Society & health' },
  { route: 'data', label: 'Data & sources' },
  { route: 'about', label: 'About' },
];
