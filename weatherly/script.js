function applyCardTheme() {
  const themeInput = document.getElementById('theme-switch');
  if (themeInput && themeInput.checked) {
    document.querySelectorAll('.day-card').forEach(card => {
      card.style.backgroundColor = '#423f3fff';
    });
    document.querySelectorAll('.hour').forEach(card => {
      card.style.backgroundColor = '#2e2d2dff';
    });
  } else {
    document.querySelectorAll('.day-card').forEach(card => {
      card.style.backgroundColor = '#fff';
    });
    document.querySelectorAll('.hour').forEach(card => {
      card.style.backgroundColor = '#fff';
    });
  }
}
const myKey = '8d645c003dc54b9882293316250609';
let defName = 'Jalandhar', defRegion = '', defCountry = '';
window.addEventListener('load', () => {
  renderUi(defName, defRegion, defCountry);
});

// Loader HTML injection (only once)
function ensureLoader() {
  if (!document.getElementById('loader-card')) {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.id = 'loader-card';
    loader.innerHTML = `
<div class="loader-container">
<div class="spinner"></div>
<div class="loading-text">Loading...</div>
</div>
`;
    document.body.appendChild(loader);
  }
}

function showLoader() {
  ensureLoader();
  document.getElementById('loader-card').style.display = 'flex';
  const mainContent = document.querySelector('.container');
  if (mainContent) mainContent.classList.add('blurred');
}

function hideLoader() {
  const loader = document.getElementById('loader-card');
  if (loader) loader.style.display = 'none';
  const mainContent = document.querySelector('.container');
  if (mainContent) mainContent.classList.remove('blurred');
}

function renderUi(locName, locRegion, locCountry) {
  // Remove all children except loader if present
  Array.from(document.body.children).forEach(child => {
    if (!child.classList || !child.classList.contains('loader')) {
      document.body.removeChild(child);
    }
  });
  ensureLoader();
  showLoader();
  // Create and append container
  const container = document.createElement('div');
  container.className = 'container';
  document.body.appendChild(container);
  fetch(`https://api.weatherapi.com/v1/current.json?key=${myKey}&q=${locName} ${locRegion} ${locCountry}`)
    .then((rawvalue) => {
      return rawvalue.json()
    })
    .then((value) => {
      const cityName = value.location.name;
      const localTime = value.location.localtime;
      const temperatureC = value.current.temp_c;
      const temperatureF = value.current.temp_f;
      const weatherText = value.current.condition.text;
      const weatherIcon = value.current.condition.icon;
      const Humidity = value.current.humidity;
      const windSpeedKph = value.current.wind_kph;
      const feelsLikeC = value.current.feelslike_c;
      const feelsLikeF = value.current.feelslike_f;
      const pressureMb = value.current.pressure_mb;
      // ...existing code...

      const title = document.createElement('title');
      title.textContent = 'Weatherly ⛅';
      document.head.appendChild(title);
      // ...existing code...
      // ---------- Header ----------
      const header = document.createElement('header');
      container.appendChild(header);

      const h1 = document.createElement('h1');
      h1.textContent = 'Weatherly';
      const img = document.createElement('img');
      h1.appendChild(img);
      header.appendChild(h1);

      const themeToggle = document.createElement('div');
      themeToggle.className = 'theme-toggle';
      header.appendChild(themeToggle);

      const themeLabelText = document.createElement('label');
      themeLabelText.textContent = 'Theme:';
      themeToggle.appendChild(themeLabelText);

      const themeSwitch = document.createElement('label');
      themeSwitch.className = 'switch';
      themeToggle.appendChild(themeSwitch);

      const themeInput = document.createElement('input');
      themeInput.type = 'checkbox';
      themeInput.id = 'theme-switch';
      themeSwitch.appendChild(themeInput);

      const themeSlider = document.createElement('span');
      themeSlider.className = 'slider round';
      themeSwitch.appendChild(themeSlider);

      // ---------- Theme Status ----------
      const themeStatus = document.createElement('h5');
      themeStatus.className = 'theme-status';
      themeStatus.textContent = 'Light';
      container.appendChild(themeStatus);

      // ---------- Search Bar ----------
      const searchBar = document.createElement('div');
      searchBar.className = 'search-bar';
      container.appendChild(searchBar);

      const searchInput = document.createElement('input');
      searchInput.setAttribute('type', 'text');
      searchInput.setAttribute('placeholder', 'Location');
      searchBar.appendChild(searchInput);

      const searchButton = document.createElement('button');
      searchButton.className = 'close-btn';
      searchButton.textContent = '🔍';
      searchBar.appendChild(searchButton);

      const para = document.createElement('p');
      para.className = 'noFound';
      para.textContent = '';
      container.appendChild(para);

      // ---------- Location Info ----------
      const currlocation = document.createElement('div');
      currlocation.className = 'Depur';
      container.appendChild(currlocation);

      const locationText = document.createElement('p');
      locationText.textContent = 'Current location : ';
      const locationStrong = document.createElement('strong');
      locationStrong.textContent = `${cityName} ${defRegion} ${defCountry}`;
      locationText.appendChild(locationStrong);
      currlocation.appendChild(locationText);

      const dateTime = document.createElement('p');
      dateTime.className = 'datetime';
      dateTime.textContent = `Date & Time: ${localTime}`;
      currlocation.appendChild(dateTime);

      // ---------- Current Weather ----------
      const currentWeather = document.createElement('section');
      currentWeather.className = 'current-weather';
      container.appendChild(currentWeather);

      const currentWeatherTitle = document.createElement('h2');
      currentWeatherTitle.textContent = 'current Weather:';
      currentWeather.appendChild(currentWeatherTitle);

      const temp = document.createElement('p');
      temp.textContent = `Temperature: ${temperatureC}°C | Feels Like: ${feelsLikeC}°C`;
      currentWeather.appendChild(temp);

      const condition = document.createElement('p');
      condition.classList.add('condition');
      condition.textContent = 'Condition: ' + weatherText;
      currentWeather.appendChild(condition);

      const humidity = document.createElement('p');
      humidity.classList.add('humidity');
      humidity.textContent = `Humidity: ${Humidity}% | Wind: ${windSpeedKph} km/h | Pressure: ${pressureMb} hPa`;
      currentWeather.appendChild(humidity);
      const sun = document.createElement('p');
      sun.textContent = '';
      currentWeather.appendChild(sun);

      const conditionImg = document.createElement('img');
      currentWeather.appendChild(conditionImg);
      fetch(`https://api.weatherapi.com/v1/forecast.json?key=${myKey}&q=${locName} ${locRegion} ${locCountry}&days=7&aqi=yes&alerts=yes`)
        .then((rawvalue) => {
          return rawvalue.json()
        }).then((data) => {
          let lastUpdated = data.current.last_updated;
          let AQI = data.current.air_quality['us-epa-index'];
          let PM25 = data.current.air_quality['pm2_5'];
          let CO = data.current.air_quality['co'];
          let sunrise = data.forecast.forecastday[0].astro.sunrise;
          let sunset = data.forecast.forecastday[0].astro.sunset;
          sun.textContent = ` Sunrise: ${sunrise} | Sunset: ${sunset}`;
          // ---------- Alerts ----------
          if (data.alerts && data.alerts.alert && data.alerts.alert.length > 0) {
            const alerts = document.createElement('section');
            alerts.className = 'alerts';
            container.appendChild(alerts);
            const alertsTitle = document.createElement('h3');
            alertsTitle.textContent = 'Weather Alerts:';
            alerts.appendChild(alertsTitle);
            const alert1 = document.createElement('p');
            alert1.textContent = 'Heatwave Warning in effect until 6 PM';
            alerts.appendChild(alert1);
            const alert2 = document.createElement('p');
            alert2.textContent = 'Thunderstorm expected tomorrow afternoon';
            alerts.appendChild(alert2);
          }

          // ---------- AQI ----------
          const aqi = document.createElement('section');
          aqi.className = 'aqi';
          container.appendChild(aqi);
          const aqiTitle = document.createElement('h3');
          aqiTitle.textContent = 'Air Quality Index (AQI):';
          aqi.appendChild(aqiTitle);
          const aqiData = document.createElement('p');
          aqiData.textContent = `AQI: ${AQI} - Moderate | PM2.5: ${PM25} µg/m³ | CO: ${CO} ppm`;
          aqi.appendChild(aqiData);

          // Store forecast and hourly data
          let forecastData = data.forecast.forecastday;
          let hourlyData = data.forecast.forecastday[0].hour;

          // ---------- 7-Day Forecast ----------
          const forecast = document.createElement('section');
          forecast.className = 'forecast-7';
          container.appendChild(forecast);
          const forecastTitle = document.createElement('h3');
          forecastTitle.textContent = '7-Day Forecast:';
          forecast.appendChild(forecastTitle);
          const forecastCards = document.createElement('div');
          forecastCards.className = 'forecast-cards';
          forecast.appendChild(forecastCards);

          // ---------- Hourly Forecast ----------
          const hourly = document.createElement('section');
          hourly.className = 'hourly-forecast';
          container.appendChild(hourly);
          const hourlyTitle = document.createElement('h3');
          hourlyTitle.textContent = 'Hourly Forecast :';
          hourly.appendChild(hourlyTitle);
          const hourlyScroll = document.createElement('div');
          hourlyScroll.className = 'hourly-scroll';
          hourly.appendChild(hourlyScroll);

          // ---------- Footer ----------
          const footer = document.createElement('footer');
          container.appendChild(footer);

          const units = document.createElement('div');
          units.className = 'units';
          footer.appendChild(units);

          const unitsLabel = document.createElement('label');
          unitsLabel.textContent = 'Units:';
          units.appendChild(unitsLabel);

          const unitSwitch = document.createElement('label');
          unitSwitch.className = 'switch';
          units.appendChild(unitSwitch);

          const unitInput = document.createElement('input');
          unitInput.type = 'checkbox';
          unitInput.id = 'unit-switch';
          unitSwitch.appendChild(unitInput);

          const unitSlider = document.createElement('span');
          unitSlider.className = 'slider round';
          unitSwitch.appendChild(unitSlider);

          const unitText = document.createElement('span');
          unitText.className = 'unit-label';
          unitText.textContent = '°C';
          units.appendChild(unitText);

          const updated = document.createElement('p');
          updated.className = 'updated';
          updated.textContent = `Last Updated: ${lastUpdated}`;
          footer.appendChild(updated);

          // ...existing code...
          hideLoader();

          // 7-Day Forecast rendering function
          function renderForecastCards(unit) {
            forecastCards.innerHTML = '';
            forecastData.forEach(forecast => {
              const dayCard = document.createElement('div');
              dayCard.className = 'day-card';
              const day1 = document.createElement('img');
              day1.src = forecast.day.condition.icon;
              day1.alt = forecast.day.condition.text;
              const day2 = document.createElement('p');
              day2.textContent = unit === 'F'
                ? `${forecast.day.maxtemp_f}°F / ${forecast.day.mintemp_f}°F`
                : `${forecast.day.maxtemp_c}°C / ${forecast.day.mintemp_c}°C`;
              dayCard.appendChild(day1);
              dayCard.appendChild(day2);
              forecastCards.appendChild(dayCard);
            });
            // Apply dark mode style if needed
            const themeInput = document.getElementById('theme-switch');
            if (themeInput && themeInput.checked) {
              document.querySelectorAll('.day-card').forEach(card => {
                card.style.backgroundColor = '#423f3fff';
              });
            }
          }

          // Hourly Forecast rendering function
          function renderHourlyCards(unit) {
            hourlyScroll.innerHTML = '';
            hourlyData.forEach(hourData => {
              const HourCard = document.createElement('div');
              HourCard.className = 'hour';
              const time = document.createElement('p');
              time.textContent = hourData.time.split(' ')[1];
              const icon = document.createElement('img');
              icon.src = hourData.condition.icon;
              icon.alt = hourData.condition.text;
              const tempHour = document.createElement('p');
              tempHour.className = 'temp-hour';
              tempHour.textContent = unit === 'F'
                ? `${hourData.temp_f}°F`
                : `${hourData.temp_c}°C`;
              HourCard.appendChild(time);
              HourCard.appendChild(icon);
              HourCard.appendChild(tempHour);
              hourlyScroll.appendChild(HourCard);
            });
            // Apply dark mode style if needed
            const themeInput = document.getElementById('theme-switch');
            if (themeInput && themeInput.checked) {
              document.querySelectorAll('.hour').forEach(card => {
                card.style.backgroundColor = '#2e2d2dff';
              });
            }
          }

          // Initial render with Celsius
          renderForecastCards('C');
          renderHourlyCards('C');

          // Add event listener to unit switch
          unitInput.addEventListener('change', function () {
            const unit = unitInput.checked ? 'F' : 'C';
            renderForecastCards(unit);
            renderHourlyCards(unit);
            unitText.textContent = unitInput.checked ? '°F' : '°C';
            temp.textContent = unitInput.checked
              ? `Temperature: ${temperatureF}°F | Feels Like: ${feelsLikeF}°F`
              : `Temperature: ${temperatureC}°C | Feels Like: ${feelsLikeC}°C`;
            // Always reapply card background color based on theme
            const themeInput = document.getElementById('theme-switch');
            if (themeInput && themeInput.checked) {
              document.querySelectorAll('.day-card').forEach(card => {
                card.style.backgroundColor = '#423f3fff';
              });
              document.querySelectorAll('.hour').forEach(card => {
                card.style.backgroundColor = '#2e2d2dff';
              });
            } else {
              document.querySelectorAll('.day-card').forEach(card => {
                card.style.backgroundColor = '#fff';
              });
              document.querySelectorAll('.hour').forEach(card => {
                card.style.backgroundColor = '#fff';
              });
            }
          });
          // 7-Day Forecast rendering function
          function renderForecastCards(unit) {
            forecastCards.innerHTML = '';
            forecastData.forEach(forecast => {
              const dayCard = document.createElement('div');
              dayCard.className = 'day-card';
              const day1 = document.createElement('img');
              day1.src = forecast.day.condition.icon;
              day1.alt = forecast.day.condition.text;
              const day2 = document.createElement('p');
              day2.textContent = unit === 'F'
                ? `${forecast.day.maxtemp_f}°F / ${forecast.day.mintemp_f}°F`
                : `${forecast.day.maxtemp_c}°C / ${forecast.day.mintemp_c}°C`;
              dayCard.appendChild(day1);
              dayCard.appendChild(day2);
              forecastCards.appendChild(dayCard);
            });
            applyCardTheme();
          }

          // Hourly Forecast rendering function
          function renderHourlyCards(unit) {
            hourlyScroll.innerHTML = '';
            hourlyData.forEach(hourData => {
              const HourCard = document.createElement('div');
              HourCard.className = 'hour';
              const time = document.createElement('p');
              time.textContent = hourData.time.split(' ')[1];
              const icon = document.createElement('img');
              icon.src = hourData.condition.icon;
              icon.alt = hourData.condition.text;
              const tempHour = document.createElement('p');
              tempHour.className = 'temp-hour';
              tempHour.textContent = unit === 'F'
                ? `${hourData.temp_f}°F`
                : `${hourData.temp_c}°C`;
              HourCard.appendChild(time);
              HourCard.appendChild(icon);
              HourCard.appendChild(tempHour);
              hourlyScroll.appendChild(HourCard);
            });
            applyCardTheme();
          }

          // Initial render with Celsius
          renderForecastCards('C');
          renderHourlyCards('C');

          // Add event listener to unit switch
          unitInput.addEventListener('change', function () {
            const unit = unitInput.checked ? 'F' : 'C';
            renderForecastCards(unit);
            renderHourlyCards(unit);
            unitText.textContent = unitInput.checked ? '°F' : '°C';
            temp.textContent = unitInput.checked
              ? `Temperature: ${temperatureF}°F | Feels Like: ${feelsLikeF}°F`
              : `Temperature: ${temperatureC}°C | Feels Like: ${feelsLikeC}°C`;
            applyCardTheme();
          });

          const input = document.querySelector('#theme-switch');
          const body = document.querySelector('body');
          // console.log(input);
          const dayCard = document.querySelectorAll('.day-card');
          const hourCard = document.querySelectorAll('.hour');
          const themeText = document.querySelector('.theme-status');
          input.addEventListener('change', () => {
            if (input.checked) {
              body.style.backgroundColor = '#111111dc';
              container.style.backgroundColor = '#666565ff';
              container.style.color = 'white';
              themeText.textContent = 'Dark';
            }
            else {
              body.style.backgroundColor = `white`;
              container.style.backgroundColor = '#f5f5f5';
              container.style.color = 'black';
              themeText.textContent = 'Light';
            }
            applyCardTheme();
          });

          const degChange = document.querySelector('#unit-switch');
          degChange.addEventListener('change', () => {
            if (degChange.checked) {
              temp.textContent = `Temperature: ${temperatureF}°F | Feels Like: ${feelsLikeF}°F`;
              unitText.textContent = '°F';
            } else {
              temp.textContent = `Temperature: ${temperatureC}°C | Feels Like: ${feelsLikeC}°C`;
              unitText.textContent = '°C';
            }
            let unit = degChange.checked ? 'F' : 'C';
            renderForecastCards(unit);
            renderHourlyCards(unit);
          })

          function handleSearch() {
            const inputValue = searchInput.value.toLowerCase();

            fetch(`https://api.weatherapi.com/v1/search.json?key=${myKey}&q=${inputValue}`)
              .then((res) => res.json())
              .then((data) => {

                const found = data.find((value) => {
                  const url = value.url.toLowerCase();
                  return url.startsWith(inputValue);
                });

                if (found) {
                  renderUi(found.name, found.region, found.country);
                } else {
                  para.textContent = 'No match found.';
                }
              })
              .catch((error) => {
                console.error('Search fetch error:', error);
              });
          }

          searchInput.addEventListener('keydown', (evt) => {
            if (evt.key === 'Enter') {
              handleSearch();
            }
          });
          searchButton.addEventListener('click', () => {
            handleSearch();
          });
        });
      hideLoader();
      return weatherIcon;
    })
    .then((weatherIcon) => {
      document.querySelector('.current-weather img').setAttribute('src', weatherIcon);
      document.querySelector('header img').setAttribute('src', weatherIcon);
      hideLoader();
    })
    .catch((err) => {
      console.log(err);
      hideLoader();
    });
}