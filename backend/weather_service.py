"""
Real-time Weather & Transit Risk Service powered by Open-Meteo (free, no API key required).
Fetches current temperature, humidity, wind speed, rain probability, and 3-day forecasts
for Maharashtra agricultural & APMC market hubs.
"""

from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any, Dict, Tuple

import requests

OPEN_METEO_URL = "https://api.open-meteo.com/v1/forecast"

CITY_COORDS: Dict[str, Tuple[str, str, float, float]] = {
    "nashik": ("Nashik", "Maharashtra", 19.9975, 73.7898),
    "pune": ("Pune", "Maharashtra", 18.5204, 73.8567),
    "mumbai": ("Mumbai / Vashi APMC", "Maharashtra", 19.0760, 72.9986),
    "vashi": ("Mumbai / Vashi APMC", "Maharashtra", 19.0760, 72.9986),
    "satara": ("Satara", "Maharashtra", 17.6805, 74.0183),
    "lasalgaon": ("Lasalgaon APMC", "Maharashtra", 20.1456, 74.2294),
}

_WEATHER_CACHE: Dict[str, Tuple[datetime, Dict[str, Any]]] = {}


def _wmo_to_condition(code: int, humidity: float) -> str:
    if code in (51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99):
        return "Rainy"
    if humidity >= 76:
        return "Humid"
    if code in (0, 1):
        return "Sunny"
    return "Partly Cloudy"


def _compute_transit_risk(temp_c: float, humidity: int, condition: str) -> Tuple[str, str]:
    if condition == "Rainy" or humidity >= 78 or temp_c >= 34:
        return (
            "HIGH",
            f"Elevated spoilage risk ({temp_c:.1f}°C, {humidity}% humidity). Use ventilated tarpaulin cover and prioritize fast local dispatch.",
        )
    if temp_c >= 28 or humidity >= 60:
        return (
            "MODERATE",
            f"Moderate heat/humidity ({temp_c:.1f}°C, {humidity}% humidity). Harvest perishables before 10:30 AM and avoid midday highway stops.",
        )
    return (
        "LOW",
        f"Optimal cool & dry transit window ({temp_c:.1f}°C, {humidity}% humidity). Preserves produce shelf life cleanly during transport.",
    )


def get_live_weather(city: str = "Nashik", force_refresh: bool = False) -> Optional[Dict[str, Any]]:
    norm = (city or "nashik").strip().lower().split()[0].replace("/", "")
    if norm not in CITY_COORDS:
        norm = "nashik"
    display_city, state, lat, lon = CITY_COORDS[norm]

    if not force_refresh and norm in _WEATHER_CACHE:
        ts, cached = _WEATHER_CACHE[norm]
        if datetime.utcnow() - ts < timedelta(minutes=10):
            return cached

    try:
        resp = requests.get(
            OPEN_METEO_URL,
            params={
                "latitude": lat,
                "longitude": lon,
                "current": "temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code",
                "daily": "temperature_2m_max,precipitation_probability_max,weather_code",
                "timezone": "Asia/Kolkata",
                "forecast_days": 4,
            },
            timeout=8,
        )
        if resp.status_code != 200:
            return None
        payload = resp.json()
        cur = payload.get("current", {})
        daily = payload.get("daily", {})

        temp_c = round(float(cur.get("temperature_2m", 28.0)), 1)
        feels_c = round(float(cur.get("apparent_temperature", temp_c)), 1)
        humidity = int(round(float(cur.get("relative_humidity_2m", 55))))
        wind_kmh = round(float(cur.get("wind_speed_10m", 12.0)), 1)
        wcode = int(cur.get("weather_code", 1))
        condition = _wmo_to_condition(wcode, humidity)
        risk, advisory = _compute_transit_risk(temp_c, humidity, condition)

        times = daily.get("time", [])
        max_temps = daily.get("temperature_2m_max", [])
        rain_probs = daily.get("precipitation_probability_max", [])
        dcodes = daily.get("weather_code", [])

        forecast_3day = []
        for idx in range(1, min(4, len(times))):
            try:
                day_label = datetime.strptime(times[idx], "%Y-%m-%d").strftime("%a")
            except Exception:
                day_label = f"Day {idx}"
            d_hum = humidity if idx == 1 else 55
            d_cond = _wmo_to_condition(int(dcodes[idx]) if idx < len(dcodes) else 1, d_hum)
            if d_cond == "Humid":
                d_cond = "Partly Cloudy"
            forecast_3day.append({
                "day": day_label,
                "temp": round(float(max_temps[idx]) if idx < len(max_temps) else temp_c),
                "condition": d_cond,
                "rainChance": int(rain_probs[idx]) if idx < len(rain_probs) and rain_probs[idx] is not None else 5,
            })

        today_rain = int(rain_probs[0]) if rain_probs and rain_probs[0] is not None else 5
        result = {
            "city": display_city,
            "state": state,
            "temperature_c": temp_c,
            "feels_like_c": feels_c,
            "condition": condition,
            "humidity_percent": humidity,
            "wind_speed_kmh": wind_kmh,
            "precipitation_chance": today_rain,
            "uv_index": 6 if condition == "Sunny" else 4,
            "transit_decay_risk": risk,
            "advisory": advisory,
            "forecast_3day": forecast_3day,
            "source": "Open-Meteo Live Meteorological API",
            "observed_at": cur.get("time"),
        }
        _WEATHER_CACHE[norm] = (datetime.utcnow(), result)
        return result
    except Exception:
        return None
