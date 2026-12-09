import React, { useMemo } from 'react';
import indiaStatesData from '../data/indiaStates.json';
import citiesCsvRaw from '../data/cities.csv?raw';
import { ABOUT_CONTENT } from '../data/siteContent';

const SVG_W = 620;
const SVG_H = 680;
const PAD = 22;
const COS_MID = Math.cos((22 * Math.PI) / 180);

function parseCitiesCsv(csvText) {
  const lines = String(csvText || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length <= 1) return [];

  const rows = [];
  for (let i = 1; i < lines.length; i += 1) {
    const parts = lines[i]
      .split(',')
      .map((cell) => cell.replace(/^"|"$/g, '').trim());
    if (parts.length < 4) continue;

    const city = parts[0];
    const state = parts[1];
    const lat = Number.parseFloat(parts[2]);
    const lon = Number.parseFloat(parts[3]);

    if (!city || !state || !Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    rows.push({ city, state, lat, lon });
  }
  return rows;
}

function buildCurvedArc(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;

  const offset = Math.min(72, Math.max(22, dist * 0.24));
  const nx = -dy / dist;
  const ny = dx / dist;
  const sign = ny > 0.25 ? -1 : 1;

  const cx = (x1 + x2) / 2 + nx * offset * sign;
  const cy = (y1 + y2) / 2 + ny * offset * sign;

  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export default function ServiceCoverageMap() {
  const cities = useMemo(() => parseCitiesCsv(citiesCsvRaw), []);

  const { statePaths, projectPoint } = useMemo(() => {
    const states = Array.isArray(indiaStatesData?.states)
      ? indiaStatesData.states
      : [];

    let minLon = 68.1;
    let maxLon = 97.4;
    let minLat = 6.7;
    let maxLat = 37.1;

    if (states.length > 5) {
      let dMinLon = Infinity;
      let dMaxLon = -Infinity;
      let dMinLat = Infinity;
      let dMaxLat = -Infinity;

      for (const st of states) {
        for (const ring of st.polygons || []) {
          for (const pt of ring) {
            if (pt[0] < dMinLon) dMinLon = pt[0];
            if (pt[0] > dMaxLon) dMaxLon = pt[0];
            if (pt[1] < dMinLat) dMinLat = pt[1];
            if (pt[1] > dMaxLat) dMaxLat = pt[1];
          }
        }
      }

      if (Number.isFinite(dMinLon)) {
        minLon = dMinLon;
        maxLon = dMaxLon;
        minLat = dMinLat;
        maxLat = dMaxLat;
      }
    }

    const geoWidth = (maxLon - minLon) * COS_MID;
    const geoHeight = maxLat - minLat;
    const scale = Math.min((SVG_W - PAD * 2) / geoWidth, (SVG_H - PAD * 2) / geoHeight);
    const renderedW = geoWidth * scale;
    const renderedH = geoHeight * scale;
    const offsetX = (SVG_W - renderedW) / 2;
    const offsetY = (SVG_H - renderedH) / 2;

    const project = (lat, lon) => ({
      x: offsetX + (lon - minLon) * COS_MID * scale,
      y: offsetY + (maxLat - lat) * scale,
    });

    const paths = states.map((st) => {
      const normalized = st.name.trim().toLowerCase();
      const d = (st.polygons || [])
        .map((ring) => {
          if (!ring.length) return '';
          const cmds = ring.map(([lon, lat], idx) => {
            const { x, y } = project(lat, lon);
            return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
          });
          return `${cmds.join(' ')} Z`;
        })
        .filter(Boolean)
        .join(' ');

      return {
        name: st.name,
        normalized,
        d,
      };
    });

    return { statePaths: paths, projectPoint: project };
  }, []);

  const basePoint = useMemo(
    () => projectPoint(ABOUT_CONTENT.baseCity.lat, ABOUT_CONTENT.baseCity.lon),
    [projectPoint]
  );

  const projectedCities = useMemo(
    () =>
      cities.map((c) => ({
        ...c,
        ...projectPoint(c.lat, c.lon),
      })),
    [cities, projectPoint]
  );

  const featuredSet = useMemo(
    () => new Set(ABOUT_CONTENT.featuredRouteCities.map((c) => c.toLowerCase())),
    []
  );

  const highlightedStateSet = useMemo(
    () => new Set(ABOUT_CONTENT.highlightedStates),
    []
  );

  const boxW = 144;
  const minOffsetX = 8 - basePoint.x;
  const boxX = Math.max(minOffsetX, -boxW / 2);

  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-4 sm:p-6">
      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          role="img"
          aria-label="Map of India showing Rajvadiya Associates base in Ahmedabad, Gujarat and service coverage lines across Indian cities"
          className="w-full h-auto max-h-[500px] mx-auto select-none"
        >
          <rect x="0" y="0" width={SVG_W} height={SVG_H} fill="#FFFFFF" />

          {/* State Boundaries */}
          <g>
            {statePaths.map((st, idx) => {
              const isGujarat = st.normalized === 'gujarat';
              const isHighlightedState = highlightedStateSet.has(st.normalized);

              let fill = '#EDF1F6';
              let stroke = '#CBD5E1';
              let strokeWidth = 0.85;

              if (isGujarat) {
                fill = '#C89436';
                stroke = '#9A6B19';
                strokeWidth = 1.25;
              } else if (isHighlightedState) {
                fill = '#F4E6C8';
                stroke = '#D6B472';
                strokeWidth = 0.95;
              }

              return (
                <path
                  key={`${st.name}-${idx}`}
                  d={st.d}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinejoin="round"
                >
                  <title>{st.name}</title>
                </path>
              );
            })}
          </g>

          {/* Simple Static Curved City Lines from Ahmedabad */}
          <g>
            {projectedCities.map((city) => {
              const isFeatured = featuredSet.has(city.city.toLowerCase());
              const d = buildCurvedArc(basePoint.x, basePoint.y, city.x, city.y);
              return (
                <path
                  key={`line-${city.city}-${city.state}`}
                  d={d}
                  fill="none"
                  stroke={isFeatured ? '#C89436' : '#0D2244'}
                  strokeWidth={isFeatured ? 1.75 : 1.1}
                  strokeOpacity={isFeatured ? 0.9 : 0.28}
                  strokeLinecap="round"
                />
              );
            })}
          </g>

          {/* City Dots & Labels */}
          <g>
            {projectedCities.map((city) => {
              const isFeatured = featuredSet.has(city.city.toLowerCase());
              const labelOnLeft =
                city.city.toLowerCase() === 'mumbai' ||
                city.city.toLowerCase() === 'rajkot' ||
                city.x > SVG_W * 0.68;
              const labelOffsetX = labelOnLeft ? -10 : 10;
              const textAnchor = labelOnLeft ? 'end' : 'start';

              return (
                <g
                  key={`dot-${city.city}-${city.state}`}
                  transform={`translate(${city.x.toFixed(1)}, ${city.y.toFixed(1)})`}
                >
                  <title>{`${city.city}, ${city.state}`}</title>
                  <circle
                    r={isFeatured ? 4.3 : 3.1}
                    fill="#FFFFFF"
                    stroke="#0D2244"
                    strokeWidth={isFeatured ? 2 : 1.5}
                  />
                  {isFeatured && (
                    <text
                      x={labelOffsetX}
                      y={4}
                      textAnchor={textAnchor}
                      className="text-[11px] font-bold"
                      fill="#0D2244"
                      stroke="#FFFFFF"
                      strokeWidth="3.5"
                      paintOrder="stroke"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {city.city}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Ahmedabad Base Navy Pin */}
          <g
            transform={`translate(${basePoint.x.toFixed(1)}, ${basePoint.y.toFixed(1)})`}
            aria-label={ABOUT_CONTENT.baseCity.pinLabel}
          >
            <circle
              r={11}
              fill="#0D2244"
              fillOpacity={0.14}
              stroke="#0D2244"
              strokeOpacity={0.35}
              strokeWidth={1}
            />
            <path
              d="M0,-14 C-5.5,-14 -9.5,-9.8 -9.5,-4.6 C-9.5,2.2 0,10 0,10 C0,10 9.5,2.2 9.5,-4.6 C9.5,-9.8 5.5,-14 0,-14 Z"
              fill="#0D2244"
              stroke="#FFFFFF"
              strokeWidth={1.6}
            />
            <circle cx="0" cy="-4.6" r="3" fill="#DFB054" />

            <g transform="translate(0, -18)">
              <rect
                x={boxX}
                y="-24"
                width={boxW}
                height="22"
                rx="6"
                fill="#0D2244"
              />
              <text
                x={boxX + boxW / 2}
                y="-9"
                textAnchor="middle"
                fill="#FFFFFF"
                className="text-[10.5px] font-bold"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {ABOUT_CONTENT.baseCity.pinLabel}
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Small Legend Below Map */}
      <div className="mt-4 pt-3.5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#5A6577]">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#0D2244] border-2 border-[#DFB054] inline-block shrink-0" />
          <span className="font-medium text-[#1E293B]">Ahmedabad · Our Base</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white border-2 border-[#0D2244] inline-block shrink-0" />
          <span>City Dots</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-[2px] bg-[#C89436] inline-block rounded-full shrink-0" />
          <span>Coverage Lines</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-[#C89436] inline-block shrink-0" />
          <span>Gujarat (Primary Base)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-[#F4E6C8] border border-[#D6B472] inline-block shrink-0" />
          <span>Rajasthan, UP &amp; Assam</span>
        </div>
      </div>
    </div>
  );
}
