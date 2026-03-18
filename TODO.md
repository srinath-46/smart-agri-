# Climate Live Location Fix - Real Weather API + Geolocation

## Steps to Complete:

- [ ] 1. Create backend/.env with `WEATHER_API_KEY=7cfd74bfc723df7fc915a950853d9553`
- [ ] 2. `cd backend && npm install axios` for API calls
- [ ] 3. Update backend/services/weatherService.js: Replace mock with OpenWeatherMap API (current + forecast)
- [ ] 4. Update backend/routes/climate.js: Accept ?lat=&lon= params, pass to service
- [ ] 5. Update frontend/src/components/ClimateDashboard.tsx: Browser geolocation, pass lat/lon to APIs, Chennai fallback
- [ ] 6. Adjust cron to use default Chennai coords if no lat/lon
- [ ] 7. Restart backend/frontend, test climate page (allow geolocation)

## Testing:

- Console logs for location detection
- Real data from OpenWeatherMap
- Fallback to Chennai (13.0827, 80.2707)
