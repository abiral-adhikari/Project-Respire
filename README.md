# Project Respire

Respire is a team project for exploring air pollution at a specific location. The API turns coordinates into air quality readings, the Android app displays local conditions, and a Streamlit dashboard compares sensor measurements with model predictions.

<img src="Respire.png" alt="Respire" width="320">

## My contribution

I built the [Node.js API](Backend/) for account and device registration, air quality lookups and pollutant estimates. I also implemented [device rankings with Redis](Backend/controllers/redis.js) and worked on the [Hedera testnet rewards](Backend/controllers/transaction.js).

[Abiral Adhikari’s commits](https://github.com/abiral-adhikari/Project-Respire/commits/main/?author=abiral-adhikari) · [Team history](https://github.com/abiral-adhikari/Project-Respire/commits/main/)

## Explore the project

| Component | What to look at |
| --- | --- |
| [Backend](Backend/routes/routes.js) | Express routes for pollution data, predictions, accounts, devices, rankings and rewards |
| [Android app](Frontend/) | Kotlin screens for locations, local readings and user profiles |
| [Model comparison](Streamlit/) | Error analysis, R² scores and measured versus predicted values for OPC and PJ sensors |
| [Hardware](Circuit_Design_and_BOM/) | Circuit schematics and bill of materials |
| [Web interface](Landing%20Page%20for%20Godaddy%20Domain/) | Location search, air quality and historical charts |

## Preview the web interface

From the repository root, serve the static pages locally.

```sh
cd "Landing Page for Godaddy Domain"
cp config.example.js config.js
cp history_config.example.js history_config.js
python3 -m http.server 8081 --bind 127.0.0.1
```

Open [the landing page](http://127.0.0.1:8081/). Live lookups use AirVisual and OpenWeather in `config.js` and Weatherbit in `history_config.js`. Browser configuration is visible to visitors. Use only keys intended for client access.

## Run the API

From the repository root, install Node.js dependencies and prepare a development configuration.

```sh
cd Backend
npm ci
cp .env.example .env
```

Start MongoDB and Redis locally or set `DATABASE` and `REDIS_URL` in `.env`. Set a random `SECRET` for JWTs. The API initializes the Hedera testnet client at startup, so supply a development `MY_ACCOUNT_ID` and `MY_PRIVATE_KEY`. Air quality lookups use `OPENWEATHER_API_KEY`.

Run `npm start`. In another terminal, request a reading for a pair of coordinates.

```sh
curl -X POST http://127.0.0.1:8080/api/pollution \
  -H 'Content-Type: application/json' \
  -d '{"lat":27.7172,"lon":85.3240}'
```

This is a prototype. Use test accounts and keep the API local. The Android and Streamlit modules have separate setup notes in their folders.

## License

[MIT](LICENSE)
