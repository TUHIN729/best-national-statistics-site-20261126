// Bangladesh in Numbers — the figures behind DeshStats.
// Every figure below was taken from a public source and carries its source
// and year with it, so the page that shows a number can also say where it
// came from. Amounts in US dollars unless the label says taka (BDT).
// Fiscal years run July to June and are written FY25 for 2024-25.

export const META = {
  country: 'Bangladesh',
  capital: 'Dhaka',
  currency: 'Bangladeshi taka (BDT)',
  areaKm2: 147570,
  areaSource: 'Bangladesh Bureau of Statistics, Statistical Pocketbook 2025',
  updated: '28 November 2026',
};

export const SOURCES = {
  wb: 'World Bank, World Development Indicators',
  bbs: 'Bangladesh Bureau of Statistics, Statistical Pocketbook 2025',
  census: 'Population and Housing Census 2022, Bangladesh Bureau of Statistics',
  bb: 'Bangladesh Bank',
  btrc: 'Bangladesh Telecommunication Regulatory Commission',
  ilo: 'International Labour Organization, modelled estimates',
  undp: 'United Nations Development Programme, Human Development Report',
  factbook: 'CIA World Factbook, 2025 edition',
};

// People — population in millions, mid-year estimates.
export const POPULATION_SERIES = [
  { year: 2021, value: 170.07, source: SOURCES.bbs },
  { year: 2022, value: 171.74, source: SOURCES.bbs },
  { year: 2023, value: 172.92, source: SOURCES.bbs },
  { year: 2024, value: 173.56, source: 'Destatis, international statistics' },
  { year: 2025, value: 175.69, source: SOURCES.wb },
];

export const PEOPLE = [
  { label: 'Population', value: '175.7 million', year: 2025, source: SOURCES.wb, note: '8th largest in the world' },
  { label: 'Population growth', value: '1.2% a year', year: 2025, source: SOURCES.wb, note: 'Slowing from 1.9% in 2000' },
  { label: 'Density', value: '1,171 per km²', year: 2025, source: SOURCES.bbs, note: 'One of the densest countries on Earth' },
  { label: 'Urban share', value: '33.2%', year: 2025, source: SOURCES.wb, note: 'About 58 million people live in towns and cities' },
  { label: 'Sex ratio', value: '96.3 men per 100 women', year: 2025, source: SOURCES.bbs, note: '' },
  { label: 'Fertility rate', value: '2.14 children per woman', year: 2024, source: SOURCES.wb, note: 'Near replacement level' },
  { label: 'Land area', value: '147,570 km²', year: 2025, source: SOURCES.bbs, note: '8 divisions, 64 districts, 495 upazilas' },
];

// Divisions — Census 2022, adjusted populations, with districts and upazilas.
export const DIVISIONS = [
  { name: 'Dhaka', population: 45643915, districts: 13, upazilas: 89, capital: 'Dhaka' },
  { name: 'Chattogram', population: 34178581, districts: 11, upazilas: 104, capital: 'Chattogram' },
  { name: 'Rajshahi', population: 20794023, districts: 8, upazilas: 67, capital: 'Rajshahi' },
  { name: 'Rangpur', population: 18020073, districts: 8, upazilas: 58, capital: 'Rangpur' },
  { name: 'Khulna', population: 17415924, districts: 10, upazilas: 59, capital: 'Khulna' },
  { name: 'Mymensingh', population: 12637524, districts: 4, upazilas: 35, capital: 'Mymensingh' },
  { name: 'Sylhet', population: 11415021, districts: 4, upazilas: 41, capital: 'Sylhet' },
  { name: 'Barishal', population: 9325818, districts: 6, upazilas: 42, capital: 'Barishal' },
];

// Largest cities — city populations, CIA World Factbook 2025 edition.
export const CITIES = [
  { name: 'Dhaka', population: 10295786, division: 'Dhaka' },
  { name: 'Chattogram', population: 3230507, division: 'Chattogram' },
  { name: 'Gazipur', population: 2677715, division: 'Dhaka' },
  { name: 'Narayanganj', population: 967951, division: 'Dhaka' },
  { name: 'Khulna', population: 719557, division: 'Khulna' },
  { name: 'Rajshahi', population: 553288, division: 'Rajshahi' },
  { name: 'Sylhet', population: 532839, division: 'Sylhet' },
  { name: 'Bogura', population: 486016, division: 'Rajshahi' },
  { name: 'Cumilla', population: 440233, division: 'Chattogram' },
  { name: 'Barishal', population: 419484, division: 'Barishal' },
];

// Economy — GDP in current US dollars, billions.
export const GDP_SERIES = [
  { year: 2015, value: 195.1, source: SOURCES.wb },
  { year: 2024, value: 450.1, source: SOURCES.factbook },
  { year: 2025, value: 456.3, source: SOURCES.wb },
];

export const GROWTH_SERIES = [
  { year: 2023, value: 5.78, source: SOURCES.wb },
  { year: 2024, value: 4.2, source: SOURCES.wb },
  { year: 2025, value: 3.5, source: SOURCES.wb },
];

export const INFLATION_SERIES = [
  { year: 2024, value: 10.5, source: 'IMF via World Bank' },
  { year: 2025, value: 8.8, source: SOURCES.wb },
];

export const ECONOMY = [
  { label: 'GDP', value: '$456.3 billion', year: 2025, source: SOURCES.wb, note: '36th largest economy' },
  { label: 'GDP per person', value: '$2,597', year: 2025, source: SOURCES.wb, note: 'PPP: $9,647 (2024)' },
  { label: 'GDP growth', value: '3.5%', year: 2025, source: SOURCES.wb, note: 'Down from 5.8% in 2023' },
  { label: 'Inflation', value: '8.8%', year: 2025, source: SOURCES.wb, note: 'Consumer prices, down from 10.5%' },
  { label: 'Unemployment', value: '3.8%', year: 2025, source: SOURCES.ilo, note: 'Youth (15–24): 9.4%' },
  { label: 'Labour force', value: '77.4 million', year: 2024, source: SOURCES.ilo, note: 'Participation rate 61.9%' },
  { label: 'Poverty rate', value: '19.2%', year: 2025, source: 'World Bank / BBS', note: 'Extreme poverty 5.6% (2024)' },
  { label: 'Human Development Index', value: '0.685', year: 2023, source: SOURCES.undp, note: 'Medium development, ranked 130th' },
];

// Who works where — share of employment, 2023.
export const SECTORS = [
  { name: 'Services', share: 44, colour: '#0b5d3b' },
  { name: 'Agriculture', share: 35, colour: '#c9a227' },
  { name: 'Industry', share: 21, colour: '#d21f3c' },
];

// Health, education and connectivity.
export const WELLBEING = [
  { label: 'Life expectancy', value: '74.9 years', year: 2024, source: SOURCES.wb, note: 'Up from 68 years in 2010' },
  { label: 'Adult literacy', value: '79.0%', year: 2022, source: SOURCES.wb, note: 'Ages 15 and over' },
  { label: 'Electricity access', value: '99.5%', year: 2024, source: SOURCES.wb, note: '98.9% of households connected (BBS, 2025)' },
  { label: 'Internet users', value: '53.4%', year: 2024, source: SOURCES.wb, note: '129.7 million internet subscribers (BTRC, Dec 2025)' },
  { label: 'Mobile subscriptions', value: '108 per 100 people', year: 2024, source: SOURCES.wb, note: '185.9 million mobile subscribers (BTRC, Dec 2025)' },
  { label: 'Households with a mobile phone', value: '98.5%', year: 2025, source: SOURCES.bbs, note: '' },
];

// Trade and remittance — billions of US dollars, fiscal years (July–June).
// Exports and imports run FY22–FY25 on Bangladesh Bank's revised basis;
// remittance is shown only for the fiscal years Bangladesh Bank published.
export const TRADE_SERIES = [
  { year: 'FY22', exports: 52.08, imports: 89.16, source: SOURCES.bb },
  { year: 'FY23', exports: 46.49, imports: 75.06, source: SOURCES.bb },
  { year: 'FY24', exports: 44.47, imports: 66.73, source: SOURCES.bb },
  { year: 'FY25', exports: 48.30, imports: 68.35, source: SOURCES.bb },
];

export const REMITTANCE_SERIES = [
  { year: 'FY21', value: 24.78, source: SOURCES.bb },
  { year: 'FY24', value: 23.91, source: SOURCES.bb },
  { year: 'FY25', value: 30.33, source: SOURCES.bb },
];

export const TRADE = [
  { label: 'Exports', value: '$48.3 billion', year: 'FY25', source: SOURCES.bb, note: 'Up 8.6% on FY24' },
  { label: 'Imports', value: '$68.4 billion', year: 'FY25', source: SOURCES.bb, note: 'Trade coverage 70.7%' },
  { label: 'Remittance', value: '$30.3 billion', year: 'FY25', source: SOURCES.bb, note: 'Record year, up 26.8%; 6.6% of GDP' },
  { label: 'Ready-made garments', value: '$39.3 billion', year: 'FY25', source: SOURCES.bb, note: '81.4% of all exports' },
  { label: 'Current account', value: '+$0.98 billion', year: 'FY25', source: SOURCES.bb, note: 'First surplus in eight years' },
  { label: 'Foreign exchange reserves', value: '≈ $25 billion', year: 'Jul 2025', source: SOURCES.bb, note: 'IMF BPM6 method' },
];

export const EXPORT_MIX = [
  { name: 'Ready-made garments', value: 39.34, colour: '#0b5d3b' },
  { name: 'All other goods', value: 8.96, colour: '#c9a227' },
];

// One flat index so the search box can find any indicator on the site.
export function indicatorIndex() {
  const rows = [];
  const push = (section, item) => rows.push({ section, ...item });
  PEOPLE.forEach((i) => push('Population', i));
  ECONOMY.forEach((i) => push('Economy', i));
  WELLBEING.forEach((i) => push('Health & education', i));
  TRADE.forEach((i) => push('Trade & remittance', i));
  return rows;
}
