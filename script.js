// Scroll-triggered fade-in animations
const sections = document.querySelectorAll('section');
sections.forEach((section) => section.classList.add('fade-in'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);

sections.forEach((section) => observer.observe(section));

// Make hero visible immediately
document.querySelector('.hero').classList.add('visible');

// Duolingo streak counter
// Set your streak and the date it was accurate
const streakOnDate = 1120;
const referenceDate = new Date('2026-02-09');

const today = new Date();
today.setHours(0, 0, 0, 0);
referenceDate.setHours(0, 0, 0, 0);
const daysSince = Math.floor((today - referenceDate) / (1000 * 60 * 60 * 24));
document.getElementById('duo-streak').textContent = streakOnDate + daysSince;

// Live weather for Eindhoven (Open-Meteo, no API key needed)
const WEATHER_CODES = {
  0: ['Clear sky', '☀️', '🌙'],
  1: ['Mostly clear', '🌤️', '🌙'],
  2: ['Partly cloudy', '⛅', '☁️'],
  3: ['Overcast', '☁️', '☁️'],
  45: ['Fog', '🌫️', '🌫️'],
  48: ['Freezing fog', '🌫️', '🌫️'],
  51: ['Light drizzle', '🌦️', '🌧️'],
  53: ['Drizzle', '🌦️', '🌧️'],
  55: ['Heavy drizzle', '🌧️', '🌧️'],
  56: ['Freezing drizzle', '🌧️', '🌧️'],
  57: ['Freezing drizzle', '🌧️', '🌧️'],
  61: ['Light rain', '🌦️', '🌧️'],
  63: ['Rain', '🌧️', '🌧️'],
  65: ['Heavy rain', '🌧️', '🌧️'],
  66: ['Freezing rain', '🌧️', '🌧️'],
  67: ['Freezing rain', '🌧️', '🌧️'],
  71: ['Light snow', '🌨️', '🌨️'],
  73: ['Snow', '❄️', '❄️'],
  75: ['Heavy snow', '❄️', '❄️'],
  77: ['Snow grains', '🌨️', '🌨️'],
  80: ['Light showers', '🌦️', '🌧️'],
  81: ['Showers', '🌧️', '🌧️'],
  82: ['Heavy showers', '🌧️', '🌧️'],
  85: ['Snow showers', '🌨️', '🌨️'],
  86: ['Heavy snow showers', '🌨️', '🌨️'],
  95: ['Thunderstorm', '⛈️', '⛈️'],
  96: ['Thunderstorm with hail', '⛈️', '⛈️'],
  99: ['Thunderstorm with hail', '⛈️', '⛈️'],
};

async function loadWeather() {
  const now = document.getElementById('weather-now');
  const detail = document.getElementById('weather-detail');
  const icon = document.getElementById('weather-icon');
  try {
    const url =
      'https://api.open-meteo.com/v1/forecast?latitude=51.4416&longitude=5.4697' +
      '&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day' +
      '&timezone=Europe%2FAmsterdam';
    const res = await fetch(url);
    if (!res.ok) throw new Error('Weather request failed');
    const { current } = await res.json();
    const [label, dayIcon, nightIcon] = WEATHER_CODES[current.weather_code] || ['Unknown', '🌡️', '🌡️'];
    icon.textContent = current.is_day ? dayIcon : nightIcon;
    now.textContent = Math.round(current.temperature_2m) + '°C · ' + label;
    detail.textContent =
      'Feels like ' + Math.round(current.apparent_temperature) + '°C · ' +
      Math.round(current.wind_speed_10m) + ' km/h wind';
  } catch (err) {
    now.textContent = 'Weather unavailable right now';
    detail.textContent = '';
  }
}

loadWeather();
