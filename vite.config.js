import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const LOCAL_ASSET_MAP = [
  {
    src: 'C:/Users/boran/.gemini/antigravity/brain/1bd23190-9169-4710-b5de-f64bc63fbb50/.user_uploaded/media_1796838997161_aff2feec.jpg',
    dest: path.join(__dirname, 'public', 'images', 'hero-warehouse-auditor.jpg'),
  },
  {
    src: 'C:/Users/boran/.gemini/antigravity/brain/1bd23190-9169-4710-b5de-f64bc63fbb50/fixed_asset_verification_cnc_1796840701728.jpg',
    dest: path.join(__dirname, 'public', 'images', 'machinery-verification.jpg'),
  },
  {
    src: 'C:/Users/boran/.gemini/antigravity/brain/1bd23190-9169-4710-b5de-f64bc63fbb50/.user_uploaded/media_1796839011844_ae33a9b0.jpg',
    dest: path.join(__dirname, 'public', 'images', 'it-verification.jpg'),
  },
  {
    src: 'C:/Users/boran/.gemini/antigravity/brain/1bd23190-9169-4710-b5de-f64bc63fbb50/.user_uploaded/media_1796839037063_8ca0f00e.jpg',
    dest: path.join(__dirname, 'public', 'images', 'stock-verification.jpg'),
  },
  {
    src: 'C:/Users/boran/.gemini/antigravity/brain/1bd23190-9169-4710-b5de-f64bc63fbb50/.user_uploaded/media_1796839064976_d9aebfb6.jpg',
    dest: path.join(__dirname, 'public', 'images', 'business-finance-advisory.jpg'),
  },
  {
    src: 'C:/Users/boran/.gemini/antigravity/brain/1bd23190-9169-4710-b5de-f64bc63fbb50/audit_binders_desk_final_1796844764479.jpg',
    dest: path.join(__dirname, 'public', 'images', 'assignments-completed.jpg'),
  },
  {
    src: 'C:/Users/boran/.gemini/antigravity/brain/1bd23190-9169-4710-b5de-f64bc63fbb50/indian_industrial_warehouse_exterior_1796844684648.jpg',
    dest: path.join(__dirname, 'public', 'images', 'client-sites.jpg'),
  },
  {
    src: 'C:/Users/boran/.gemini/antigravity/brain/1bd23190-9169-4710-b5de-f64bc63fbb50/indian_logistics_highway_corridor_final_1796844812008.jpg',
    dest: path.join(__dirname, 'public', 'images', 'cities-coverage.jpg'),
  },
];

const INDIA_GEOJSON_SOURCES = [
  'https://gist.githubusercontent.com/jbrobst/56c13bbbf9d97d187fea01ca62ea5112/raw/e388c4cae20aa53cb5090210a42ebb9b765c0a36/india_states.geojson',
  'https://raw.githubusercontent.com/india-in-data/india-states-2019/master/india_states.geojson',
  'https://raw.githubusercontent.com/geohacker/india/master/state/india_state.geojson',
];

const INDIA_STATES_JSON_PATH = path.join(__dirname, 'src', 'data', 'indiaStates.json');

function simplifyRing(ring, minDist = 0.055) {
  if (!Array.isArray(ring) || ring.length < 4) return [];
  const simplified = [];
  let prev = null;
  for (let i = 0; i < ring.length; i += 1) {
    const pt = ring[i];
    if (!Array.isArray(pt) || pt.length < 2) continue;
    const lon = Number(pt[0]);
    const lat = Number(pt[1]);
    if (!Number.isFinite(lon) || !Number.isFinite(lat)) continue;
    if (!prev || i === ring.length - 1 || Math.hypot(lon - prev[0], lat - prev[1]) >= minDist) {
      const rounded = [Number(lon.toFixed(3)), Number(lat.toFixed(3))];
      simplified.push(rounded);
      prev = rounded;
    }
  }
  return simplified.length >= 3 ? simplified : [];
}

function extractPolygons(geometry) {
  if (!geometry) return [];
  if (geometry.type === 'Polygon') {
    const outer = simplifyRing(geometry.coordinates?.[0]);
    return outer.length >= 3 ? [outer] : [];
  }
  if (geometry.type === 'MultiPolygon') {
    const polys = [];
    for (const poly of geometry.coordinates || []) {
      const outer = simplifyRing(poly?.[0]);
      if (outer.length >= 3) polys.push(outer);
    }
    return polys;
  }
  return [];
}

let geoSyncPromise = null;

function ensureIndiaStatesGeoJson() {
  if (geoSyncPromise) return geoSyncPromise;

  geoSyncPromise = (async () => {
    try {
      if (fs.existsSync(INDIA_STATES_JSON_PATH)) {
        const current = JSON.parse(fs.readFileSync(INDIA_STATES_JSON_PATH, 'utf8'));
        if (!current.fallback && Array.isArray(current.states) && current.states.length >= 25) {
          return;
        }
      }

      for (const url of INDIA_GEOJSON_SOURCES) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const geojson = await res.json();
          if (!Array.isArray(geojson?.features) || geojson.features.length < 20) continue;

          const states = [];
          for (const feat of geojson.features) {
            const props = feat.properties || {};
            const name = String(
              props.ST_NM || props.NAME_1 || props.state || props.name || ''
            ).trim();
            if (!name) continue;
            const polygons = extractPolygons(feat.geometry);
            if (polygons.length > 0) {
              states.push({ name, polygons });
            }
          }

          if (states.length >= 20) {
            fs.writeFileSync(
              INDIA_STATES_JSON_PATH,
              JSON.stringify({ fallback: false, states }, null, 2),
              'utf8'
            );
            return;
          }
        } catch {
          // Try next source
        }
      }
    } catch {
      // Keep fallback cleanly if offline
    }
  })();

  return geoSyncPromise;
}

function syncLocalAuditImages() {
  for (const { src, dest } of LOCAL_ASSET_MAP) {
    try {
      if (!fs.existsSync(dest) && fs.existsSync(src)) {
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
      }
    } catch {
      // Safe fallback when building outside local dev environment
    }
  }
}

export default defineConfig({
  plugins: [
    {
      name: 'sync-audit-images-and-map',
      configResolved() {
        syncLocalAuditImages();
        ensureIndiaStatesGeoJson();
      },
      configureServer() {
        syncLocalAuditImages();
        ensureIndiaStatesGeoJson();
      },
      async buildStart() {
        syncLocalAuditImages();
        await ensureIndiaStatesGeoJson();
      },
    },
    react(),
    tailwindcss(),
  ],
});
