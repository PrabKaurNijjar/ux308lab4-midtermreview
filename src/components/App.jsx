import React, { useState } from "react";
import {
  sqftToAcres,
  mowMinutes,
  airQuality,
  yee_ha,
  slope
} from "../lab4.js";

function Section({ title, children }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 16, marginBottom: 16 }}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export default function App() {
  const [sqft, setSqft] = useState(43560);
  const [width, setWidth] = useState(10);
  const [length, setLength] = useState(10);
  const [rate, setRate] = useState(5);
  const [aqi, setAqi] = useState(25);
  const [yeeNum, setYeeNum] = useState(21);
  const [x1, setX1] = useState(0);
  const [y1, setY1] = useState(0);
  const [x2, setX2] = useState(2);
  const [y2, setY2] = useState(2);

  return (
    <div style={{ maxWidth: 700, margin: "24px auto", fontFamily: "Arial" }}>
      <h1>Lab 4 Interactive Demo</h1>

      <Section title="1 Square feet to acres">
        <input type="number" value={sqft} onChange={e => setSqft(+e.target.value)} />
        <p>Acres: <strong>{sqftToAcres(sqft)}</strong></p>
      </Section>

      <Section title="2 Lawn mowing time">
        <input type="number" value={width} onChange={e => setWidth(+e.target.value)} /> width (m)<br />
        <input type="number" value={length} onChange={e => setLength(+e.target.value)} /> length (m)<br />
        <input type="number" value={rate} onChange={e => setRate(+e.target.value)} /> sqm/min<br />
        <p>Minutes: <strong>{mowMinutes(width, length, rate)}</strong></p>
      </Section>

      <Section title="3 Air quality">
        <input type="number" value={aqi} onChange={e => setAqi(+e.target.value)} />
        <p>Category: <strong>{airQuality(aqi)}</strong></p>
      </Section>

      <Section title="4 yee_ha">
        <input type="number" value={yeeNum} onChange={e => setYeeNum(+e.target.value)} />
        <p>Result: <strong>{yee_ha(yeeNum)}</strong></p>
      </Section>

      <Section title="5 Slope of a line">
        <input type="number" value={x1} onChange={e => setX1(+e.target.value)} /> x1<br />
        <input type="number" value={y1} onChange={e => setY1(+e.target.value)} /> y1<br />
        <input type="number" value={x2} onChange={e => setX2(+e.target.value)} /> x2<br />
        <input type="number" value={y2} onChange={e => setY2(+e.target.value)} /> y2<br />
        <p>Slope: <strong>{slope(x1, y1, x2, y2)}</strong></p>
      </Section>
    </div>
  );
}
