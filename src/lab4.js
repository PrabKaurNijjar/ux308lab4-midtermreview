export function sqftToAcres(squareFeet) {
  return squareFeet / 43560;
}

export function mowMinutes(widthM, lengthM, sqmPerMinute) {
  const area = widthM * lengthM;
  return area / sqmPerMinute;
}

export function airQuality(aqi) {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy for Sensitive Groups";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very Unhealthy";
  return "Hazardous";
}

export function yee_ha(n) {
  const div3 = n % 3 === 0;
  const div7 = n % 7 === 0;

  if (div3 && div7) return "Yee Ha";
  if (div3) return "Yee";
  if (div7) return "Ha";
  return "Nada";
}

export function slope(x1, y1, x2, y2) {
  const rise = y2 - y1;
  const run = x2 - x1;
  return rise / run;
}
