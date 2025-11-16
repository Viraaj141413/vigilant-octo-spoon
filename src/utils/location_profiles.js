const LOCATION_PROFILES = [
  {
    name: 'New York, USA',
    timezone: 'America/New_York',
    locale: 'en-US',
    language: 'en-US,en;q=0.9',
    geolocation: { latitude: 40.7128, longitude: -74.0060, accuracy: 100 },
    country: 'US'
  },
  {
    name: 'London, UK',
    timezone: 'Europe/London',
    locale: 'en-GB',
    language: 'en-GB,en;q=0.9',
    geolocation: { latitude: 51.5074, longitude: -0.1278, accuracy: 100 },
    country: 'GB'
  },
  {
    name: 'Tokyo, Japan',
    timezone: 'Asia/Tokyo',
    locale: 'ja-JP',
    language: 'ja-JP,ja;q=0.9,en;q=0.8',
    geolocation: { latitude: 35.6762, longitude: 139.6503, accuracy: 100 },
    country: 'JP'
  },
  {
    name: 'Sydney, Australia',
    timezone: 'Australia/Sydney',
    locale: 'en-AU',
    language: 'en-AU,en;q=0.9',
    geolocation: { latitude: -33.8688, longitude: 151.2093, accuracy: 100 },
    country: 'AU'
  },
  {
    name: 'Berlin, Germany',
    timezone: 'Europe/Berlin',
    locale: 'de-DE',
    language: 'de-DE,de;q=0.9,en;q=0.8',
    geolocation: { latitude: 52.5200, longitude: 13.4050, accuracy: 100 },
    country: 'DE'
  },
  {
    name: 'Paris, France',
    timezone: 'Europe/Paris',
    locale: 'fr-FR',
    language: 'fr-FR,fr;q=0.9,en;q=0.8',
    geolocation: { latitude: 48.8566, longitude: 2.3522, accuracy: 100 },
    country: 'FR'
  },
  {
    name: 'Toronto, Canada',
    timezone: 'America/Toronto',
    locale: 'en-CA',
    language: 'en-CA,en;q=0.9,fr;q=0.8',
    geolocation: { latitude: 43.6532, longitude: -79.3832, accuracy: 100 },
    country: 'CA'
  },
  {
    name: 'Mumbai, India',
    timezone: 'Asia/Kolkata',
    locale: 'en-IN',
    language: 'en-IN,hi;q=0.9,en;q=0.8',
    geolocation: { latitude: 19.0760, longitude: 72.8777, accuracy: 100 },
    country: 'IN'
  },
  {
    name: 'Singapore',
    timezone: 'Asia/Singapore',
    locale: 'en-SG',
    language: 'en-SG,zh;q=0.9,en;q=0.8',
    geolocation: { latitude: 1.3521, longitude: 103.8198, accuracy: 100 },
    country: 'SG'
  },
  {
    name: 'São Paulo, Brazil',
    timezone: 'America/Sao_Paulo',
    locale: 'pt-BR',
    language: 'pt-BR,pt;q=0.9,en;q=0.8',
    geolocation: { latitude: -23.5505, longitude: -46.6333, accuracy: 100 },
    country: 'BR'
  },
  {
    name: 'Mexico City, Mexico',
    timezone: 'America/Mexico_City',
    locale: 'es-MX',
    language: 'es-MX,es;q=0.9,en;q=0.8',
    geolocation: { latitude: 19.4326, longitude: -99.1332, accuracy: 100 },
    country: 'MX'
  },
  {
    name: 'Dubai, UAE',
    timezone: 'Asia/Dubai',
    locale: 'ar-AE',
    language: 'ar-AE,ar;q=0.9,en;q=0.8',
    geolocation: { latitude: 25.2048, longitude: 55.2708, accuracy: 100 },
    country: 'AE'
  },
  {
    name: 'Amsterdam, Netherlands',
    timezone: 'Europe/Amsterdam',
    locale: 'nl-NL',
    language: 'nl-NL,nl;q=0.9,en;q=0.8',
    geolocation: { latitude: 52.3676, longitude: 4.9041, accuracy: 100 },
    country: 'NL'
  },
  {
    name: 'Seoul, South Korea',
    timezone: 'Asia/Seoul',
    locale: 'ko-KR',
    language: 'ko-KR,ko;q=0.9,en;q=0.8',
    geolocation: { latitude: 37.5665, longitude: 126.9780, accuracy: 100 },
    country: 'KR'
  },
  {
    name: 'Madrid, Spain',
    timezone: 'Europe/Madrid',
    locale: 'es-ES',
    language: 'es-ES,es;q=0.9,en;q=0.8',
    geolocation: { latitude: 40.4168, longitude: -3.7038, accuracy: 100 },
    country: 'ES'
  },
  {
    name: 'Los Angeles, USA',
    timezone: 'America/Los_Angeles',
    locale: 'en-US',
    language: 'en-US,es;q=0.9,en;q=0.8',
    geolocation: { latitude: 34.0522, longitude: -118.2437, accuracy: 100 },
    country: 'US'
  },
  {
    name: 'Chicago, USA',
    timezone: 'America/Chicago',
    locale: 'en-US',
    language: 'en-US,en;q=0.9',
    geolocation: { latitude: 41.8781, longitude: -87.6298, accuracy: 100 },
    country: 'US'
  },
  {
    name: 'Rome, Italy',
    timezone: 'Europe/Rome',
    locale: 'it-IT',
    language: 'it-IT,it;q=0.9,en;q=0.8',
    geolocation: { latitude: 41.9028, longitude: 12.4964, accuracy: 100 },
    country: 'IT'
  },
  {
    name: 'Stockholm, Sweden',
    timezone: 'Europe/Stockholm',
    locale: 'sv-SE',
    language: 'sv-SE,sv;q=0.9,en;q=0.8',
    geolocation: { latitude: 59.3293, longitude: 18.0686, accuracy: 100 },
    country: 'SE'
  },
  {
    name: 'Bangkok, Thailand',
    timezone: 'Asia/Bangkok',
    locale: 'th-TH',
    language: 'th-TH,th;q=0.9,en;q=0.8',
    geolocation: { latitude: 13.7563, longitude: 100.5018, accuracy: 100 },
    country: 'TH'
  }
];

function getRandomLocationProfile() {
  return LOCATION_PROFILES[Math.floor(Math.random() * LOCATION_PROFILES.length)];
}

function getLocationProfileByIndex(index) {
  return LOCATION_PROFILES[index % LOCATION_PROFILES.length];
}

module.exports = {
  LOCATION_PROFILES,
  getRandomLocationProfile,
  getLocationProfileByIndex
};
