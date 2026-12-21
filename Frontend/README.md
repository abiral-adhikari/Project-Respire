# Respire for Android

Open this directory in Android Studio and sync Gradle. Set `RESPIRE_AUTH0_DOMAIN`, `RESPIRE_AUTH0_CLIENT_ID` and `RESPIRE_API_BASE_URL` in your user-level `~/.gradle/gradle.properties`. The HTTPS base URL must end in a slash.

The current [Retrofit interface](app/src/main/java/com/example/respire/ApiInterface.kt) requests pollution data with GET. The [Express API](../Backend/routes/routes.js) accepts POST with latitude and longitude. The two interfaces need to be aligned for live readings in the app.
