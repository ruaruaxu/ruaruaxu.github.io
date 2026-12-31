---
layout: homepage
---

<!-- ⭐blogs（书影音评+摄影超链接）摄影、山地民宿、红莲小学、万里学院等设计项目 notion页面 -->
<!-- 以后我的地图可以增加lived visited的所有点+图例-->

<div class="travel-map-shell">
  <div class="travel-map-layout">
    <div id="world-map-container" class="travel-map-canvas">
      <p id="loading-text">Map loading...</p>
      <div class="map-controls" aria-label="Map controls">
        <div class="basemap-toggle" aria-label="Basemap style">
          <button type="button" data-basemap="map">Map</button>
          <button type="button" data-basemap="satellite">Satellite</button>
        </div>
        <div class="map-zoom-controls" aria-label="Zoom controls">
          <button type="button" data-map-control="zoom-in" aria-label="Zoom in" title="Zoom in">+</button>
          <button type="button" data-map-control="zoom-out" aria-label="Zoom out" title="Zoom out">-</button>
          <button type="button" data-map-control="reset" aria-label="Reset map view" title="Reset map view">↻</button>
        </div>
      </div>
      <div id="map-place-card" class="map-place-card" aria-live="polite"></div>
    </div>
    <aside class="travel-timeline" aria-label="Place timeline">
      <div class="travel-timeline-title">Places</div>
      <div id="travel-timeline-list"></div>
    </aside>
  </div>
  <p class="travel-map-note">Click a marker or timeline item to explore each place.</p>
</div>

<style>
    .travel-map-shell {
      font-family: inherit;
      margin: 0 0 28px;
    }

    .visitor-tracker {
      height: 1px;
      left: -9999px;
      opacity: 0;
      overflow: hidden;
      pointer-events: none;
      position: absolute;
      top: auto;
      width: 1px;
    }

    .visitor-tracker img {
      display: block;
      height: 1px;
      width: 1px;
    }

    .travel-map-note {
      color: #666;
      font-size: 13px;
    }

    .travel-map-layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 220px;
      gap: 12px;
      min-height: 500px;
    }

    .travel-map-canvas {
      background: #f7f7f4;
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      height: 500px;
      overflow: hidden;
      position: relative;
    }

    #loading-text {
      color: #999;
      left: 50%;
      margin: 0;
      position: absolute;
      text-align: center;
      top: 50%;
      transform: translate(-50%, -50%);
    }

    .map-controls {
      align-items: flex-end;
      display: flex;
      flex-direction: column;
      gap: 5px;
      position: absolute;
      right: 10px;
      top: 10px;
      z-index: 1000;
    }

    .travel-map-canvas .ol-viewport {
      font-family: inherit;
    }

    .travel-map-canvas .ol-attribution {
      bottom: 0;
      font-size: 10px;
      right: 0;
    }

    .travel-map-marker-icon {
      background: transparent;
      border: 0;
      cursor: pointer;
      height: 0 !important;
      margin: 0 !important;
      overflow: visible;
      padding: 0;
      width: 0 !important;
    }

    .travel-map-marker-icon:focus-visible .map-marker-dot {
      outline: 2px solid var(--site-blue);
      outline-offset: 3px;
    }

    .map-marker {
      display: block;
      height: 0;
      position: relative;
      transform: none;
      width: 0;
      white-space: nowrap;
    }

    .map-marker-dot {
      background: #f4a5c8;
      border: 2px solid #fff;
      border-radius: 999px;
      box-shadow: 0 2px 10px rgba(216, 27, 114, 0.24);
      box-sizing: border-box;
      height: 14px;
      left: 0;
      position: absolute;
      top: 0;
      transform: translate(-50%, -50%);
      width: 14px;
      z-index: 1;
    }

    .map-marker-dot::after {
      animation: map-breathe 2.2s ease-in-out infinite;
      background: #f4a5c8;
      border-radius: inherit;
      content: "";
      inset: -2px;
      opacity: 0.55;
      position: absolute;
      z-index: -1;
    }

    .map-marker-loved .map-marker-dot {
      background: #f5d56e;
      box-shadow: 0 2px 8px rgba(120, 88, 18, 0.22);
    }

    .map-marker-loved .map-marker-dot::after {
      animation: none;
      background: #f5d56e;
      opacity: 0.22;
      transform: scale(1.9);
    }

    .map-marker.active .map-marker-dot,
    .map-marker:hover .map-marker-dot {
      background: var(--site-pink);
      box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.72), 0 3px 14px rgba(0, 0, 0, 0.42);
    }

    .map-marker.active .map-marker-dot::after,
    .map-marker:hover .map-marker-dot::after {
      background: var(--site-pink);
    }

    @keyframes map-breathe {
      0% { transform: scale(1); opacity: 0.68; }
      50% { transform: scale(3.4); opacity: 0.14; }
      100% { transform: scale(1); opacity: 0.68; }
    }

    .map-place-card a {
      background: rgba(255, 255, 255, 0.96);
      border: 1px solid #dcdcdc;
      border-radius: 6px;
      color: var(--site-blue);
      cursor: pointer;
      font-family: inherit;
      font-size: 12px;
      font-weight: 700;
      padding: 5px 8px;
    }

    .map-zoom-controls {
      background: rgba(255, 255, 255, 0.82);
      border: 1px solid #dcdcdc;
      border-radius: 999px;
      display: flex;
      gap: 2px;
      padding: 2px;
    }

    .map-zoom-controls button {
      align-items: center;
      background: transparent;
      border: 0;
      border-radius: 50%;
      color: var(--site-muted);
      cursor: pointer;
      display: inline-flex;
      font-family: inherit;
      font-size: 13px;
      font-weight: 700;
      height: 25px;
      justify-content: center;
      line-height: 1;
      padding: 0;
      transition: background-color 0.18s ease, box-shadow 0.18s ease, color 0.18s ease;
      width: 25px;
    }

    .map-zoom-controls button:hover {
      background: #fff;
      box-shadow: 0 1px 6px rgba(23, 49, 95, 0.14);
      color: var(--site-blue);
    }

    .basemap-toggle {
      background: rgba(255, 255, 255, 0.82);
      border: 1px solid #dcdcdc;
      border-radius: 999px;
      display: grid;
      gap: 2px;
      grid-template-columns: 1fr 1fr;
      padding: 2px;
    }

    .basemap-toggle button {
      background: transparent;
      border: 0;
      border-radius: 999px;
      color: var(--site-muted);
      min-width: 58px;
      padding: 5px 8px;
      transition: background-color 0.18s ease, box-shadow 0.18s ease, color 0.18s ease;
    }

    .basemap-toggle button.active {
      background: #fff;
      box-shadow: 0 1px 6px rgba(23, 49, 95, 0.18);
      color: var(--site-blue);
    }

    .map-place-card {
      background: rgba(255, 255, 255, 0.97);
      border: 1px solid #e1e1e1;
      border-radius: 8px;
      bottom: 14px;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
      left: 14px;
      max-width: 280px;
      padding: 12px;
      position: absolute;
      z-index: 1000;
    }

    .map-place-card h3 {
      color: var(--site-blue);
      font-size: 16px;
      margin: 0 0 6px;
    }

    .map-place-card p {
      color: #333;
      font-size: 12px;
      line-height: 1.5;
      margin: 0 0 10px;
    }

    .travel-timeline {
      border: 1px solid #e5e5e5;
      border-radius: 8px;
      max-height: 500px;
      overflow: auto;
      padding: 12px;
    }

    .travel-timeline-title {
      color: var(--site-blue);
      font-size: 14px;
      font-weight: 800;
      margin-bottom: 10px;
    }

    .timeline-group + .timeline-group {
      margin-top: 16px;
    }

    .timeline-group-title {
      align-items: center;
      color: var(--site-muted);
      display: flex;
      font-size: 12px;
      font-weight: 700;
      gap: 6px;
      letter-spacing: 0;
      margin: 0 0 8px;
      text-transform: uppercase;
    }

    .timeline-group-empty {
      border: 1px dashed #e4e7ec;
      border-radius: 8px;
      color: #7a8492;
      font-size: 12px;
      line-height: 1.35;
      padding: 9px 10px;
    }

    .timeline-item {
      background: #fff;
      border: 1px solid #e7e7e7;
      border-radius: 8px;
      box-sizing: border-box;
      cursor: pointer;
      display: block;
      font-family: inherit;
      margin-bottom: 10px;
      padding: 10px;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
      width: 100%;
    }

    .timeline-item:hover,
    .timeline-item.active {
      border-color: var(--site-pink);
      box-shadow: 0 4px 12px var(--site-pink-soft);
    }

    .timeline-item-date {
      color: #777;
      font-size: 11px;
      margin-bottom: 4px;
    }

    .timeline-item-name {
      color: var(--site-blue);
      font-size: 14px;
      font-weight: 800;
    }

    .timeline-item-role {
      color: #555;
      font-size: 11px;
      line-height: 1.35;
      margin-top: 4px;
    }

    @media print, screen and (max-width: 700px) {
      .travel-map-layout {
        grid-template-columns: 1fr;
      }

      .travel-map-canvas {
        height: 390px;
      }

      .travel-timeline {
        max-height: none;
      }
    }

</style>

<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/ol@10.11.0/ol.css">
<script src="https://cdn.jsdelivr.net/npm/ol@10.11.0/dist/ol.js"></script>

<script>
(function() {
    const defaultPhotoUrl = "{{ '/portfolio/' | relative_url }}";

    const container = document.querySelector("#world-map-container");
    const loadingText = document.querySelector("#loading-text");
    const card = document.querySelector("#map-place-card");
    const timeline = document.querySelector("#travel-timeline-list");

    const placeGroups = [
      {
        id: "lived",
        title: "Lived",
        places: [
          { name: "Hefei", date: "Birth-2019", role: "Hometown", coords: [31.8206, 117.2272], desc: "Home sweet home.", photoUrl: defaultPhotoUrl },
          { name: "Shanghai", date: "2019 - 2023", role: "B.Eng. @ Tongji", coords: [31.2304, 121.4737], desc: "Architecture and Urban Design at Tongji University.", photoUrl: defaultPhotoUrl },
          { name: "Beijing", date: "2023 - 2025", role: "M.Arch. @ Tsinghua", coords: [39.9042, 116.4074], desc: "Urban Informatics and Urban Renewal at Tsinghua University.", photoUrl: defaultPhotoUrl },
          { name: "Berkeley", date: "2025 - Present", role: "PhD @ UC Berkeley", coords: [37.8719, -122.2585], desc: "Environmental Planning at UC Berkeley.", photoUrl: defaultPhotoUrl }
        ]
      },
      {
        id: "loved",
        title: "Loved",
        places: [
          {
            name: "Lhatse",
            date: "2021",
            role: "Lhatse County, Shigatse, Tibet",
            timelineRole: "Dream Classroom Volunteer",
            coords: [29.0932, 87.6374],
            desc: "Dream Classroom project at Lhatse County Complete Primary School.",
            photoUrl: "https://mp.weixin.qq.com/s/Ey6OsoMCLCJfH4P7ziNsDg",
            linkLabel: "Read story"
          },
          {
            name: "Huocheng",
            date: "2022",
            role: "Huocheng County, Ili, Xinjiang",
            timelineRole: "Dream Classroom Volunteer",
            coords: [44.0625, 80.8765],
            desc: "Dream Classroom project at Huocheng County Middle School.",
            photoUrl: "https://mp.weixin.qq.com/s/i5wdBYEOpGJl6prYkR5HWg",
            linkLabel: "Read story"
          },
          {
            name: "Hong Kong",
            date: "2023",
            role: "Undergraduate thesis",
            coords: [22.3193, 114.1694],
            desc: "Port-Oriented and Landscape Urbanism: Hong Kong-Shenzhen Border Urban Design.",
            photoUrl: defaultPhotoUrl
          },
          {
            name: "Milan",
            date: "2024",
            role: "Lombardy, Italy",
            coords: [45.4642, 9.1900],
            desc: "Cultural exchange in Italy as an Interdisciplinary Design Innovation Scholar Program.",
            photoUrl: defaultPhotoUrl,
            journey: {
              id: "italy-2024",
              name: "Italy",
              date: "2024",
              role: "Interdisciplinary Design Innovation Scholar Program"
            }
          },
          {
            name: "Florence",
            date: "2024",
            role: "Tuscany, Italy",
            coords: [43.7696, 11.2558],
            desc: "Cultural exchange in Italy as an Interdisciplinary Design Innovation Scholar Program.",
            photoUrl: defaultPhotoUrl,
            journey: {
              id: "italy-2024",
              name: "Italy",
              date: "2024",
              role: "Interdisciplinary Design Innovation Scholar Program"
            }
          },
          {
            name: "Siena",
            date: "2024",
            role: "Tuscany, Italy",
            coords: [43.3188, 11.3308],
            desc: "Cultural exchange in Italy as an Interdisciplinary Design Innovation Scholar Program.",
            photoUrl: defaultPhotoUrl,
            journey: {
              id: "italy-2024",
              name: "Italy",
              date: "2024",
              role: "Interdisciplinary Design Innovation Scholar Program"
            }
          },
          {
            name: "Venice",
            date: "2024",
            role: "Veneto, Italy",
            coords: [45.4408, 12.3155],
            desc: "Cultural exchange in Italy as an Interdisciplinary Design Innovation Scholar Program.",
            photoUrl: defaultPhotoUrl,
            journey: {
              id: "italy-2024",
              name: "Italy",
              date: "2024",
              role: "Interdisciplinary Design Innovation Scholar Program"
            }
          },
          {
            name: "Tokyo",
            date: "2025",
            role: "Tokyo, Japan",
            coords: [35.6762, 139.6503],
            desc: "Graduation trip in Japan.",
            photoUrl: defaultPhotoUrl,
            journey: {
              id: "japan-2025",
              name: "Japan",
              date: "2025",
              role: "Graduation trip"
            }
          },
          {
            name: "Yokohama",
            date: "2025",
            role: "Kanagawa, Japan",
            coords: [35.4437, 139.6380],
            desc: "Graduation trip in Japan.",
            photoUrl: defaultPhotoUrl,
            journey: {
              id: "japan-2025",
              name: "Japan",
              date: "2025",
              role: "Graduation trip"
            }
          },
          {
            name: "Kamakura",
            date: "2025",
            role: "Kanagawa, Japan",
            coords: [35.3192, 139.5467],
            desc: "Graduation trip in Japan.",
            photoUrl: defaultPhotoUrl,
            journey: {
              id: "japan-2025",
              name: "Japan",
              date: "2025",
              role: "Graduation trip"
            }
          },
          {
            name: "Taiyuan",
            date: "2023",
            role: "Shanxi, China",
            coords: [37.8706, 112.5489],
            desc: "Jundi Travel Scholarship trip in Shanxi.",
            photoUrl: defaultPhotoUrl,
            journey: {
              id: "shanxi-2023",
              name: "Shanxi",
              date: "2023",
              role: "Jundi Travel Scholarship"
            }
          },
          {
            name: "Datong",
            date: "2023",
            role: "Shanxi, China",
            coords: [40.0768, 113.3001],
            desc: "Jundi Travel Scholarship trip in Shanxi.",
            photoUrl: defaultPhotoUrl,
            journey: {
              id: "shanxi-2023",
              name: "Shanxi",
              date: "2023",
              role: "Jundi Travel Scholarship"
            }
          },
          {
            name: "Mount Wutai",
            date: "2023",
            role: "Shanxi, China",
            coords: [39.0063, 113.5931],
            desc: "Jundi Travel Scholarship trip in Shanxi.",
            photoUrl: defaultPhotoUrl,
            journey: {
              id: "shanxi-2023",
              name: "Shanxi",
              date: "2023",
              role: "Jundi Travel Scholarship"
            }
          }
        ]
      }
    ];

    const myLocations = placeGroups.flatMap(group => (
      group.places.map(place => ({ ...place, group: group.id }))
    ));

    const tracks = [
        { from: "Hefei", to: "Shanghai" },
        { from: "Shanghai", to: "Beijing" },
        { from: "Beijing", to: "Berkeley" }
    ];

    if (!container || !window.ol) {
      if (loadingText) {
        loadingText.textContent = "Map failed to load.";
        loadingText.style.color = "red";
      }
      return;
    }

    function renderCard(d) {
      card.innerHTML = `
        <h3>${d.name}</h3>
        <p><strong>${d.date}</strong><br>${d.role}<br>${d.desc}</p>
        <a href="${d.photoUrl}" target="_blank" rel="noopener">${d.linkLabel || "View photos"}</a>
      `;
    }

    function renderJourneyCard(entry) {
      const placeNames = entry.places.map(place => place.name).join(", ");
      card.innerHTML = `
        <h3>${entry.name}</h3>
        <p><strong>${entry.date}</strong><br>${placeNames}<br>${entry.role}</p>
        <a href="${defaultPhotoUrl}" target="_blank" rel="noopener">View photos</a>
      `;
    }

    loadingText.remove();

    const projection = ol.proj.get("EPSG:3857");
    const mapSeamLongitude = -30;
    const initialCenter = [20, mapSeamLongitude + 180];

    function mapCoords([lat, lng]) {
      const displayLng = ((lng - mapSeamLongitude + 360) % 360) + mapSeamLongitude;
      return ol.proj.fromLonLat([displayLng, lat], projection);
    }

    // Reset to an Atlantic cut between South America and Africa.
    const halfWorld = projection.getExtent()[2];
    const worldWidth = 2 * halfWorld;
    const worldLeft = ol.proj.fromLonLat([mapSeamLongitude, 0], projection)[0];
    const worldExtent = [worldLeft, -halfWorld, worldLeft + worldWidth, halfWorld];

    const view = new ol.View({
      projection,
      center: mapCoords(initialCenter),
      zoom: 0,
      maxZoom: 18,
      extent: [-Infinity, -halfWorld, Infinity, halfWorld],
      multiWorld: true,
      enableRotation: false
    });
    const map = new ol.Map({
      target: container,
      view,
      controls: [new ol.control.Attribution({ collapsible: false })],
      layers: []
    });

    function resetMap(duration = 0) {
      // Fill the canvas with one world at reset, allowing continuous panning.
      const resolution = Math.min(
        ol.extent.getWidth(worldExtent) / container.clientWidth,
        ol.extent.getHeight(worldExtent) / container.clientHeight
      );
      view.cancelAnimations();
      view.setMinZoom(view.getZoomForResolution(resolution));
      view.animate({ center: mapCoords(initialCenter), resolution, duration });
    }
    resetMap();
    const resizeObserver = new ResizeObserver(() => {
      map.updateSize();
      resetMap();
    });
    resizeObserver.observe(container);

    function tileLayer(url, attribution) {
      const layer = new ol.layer.Tile({
        source: new ol.source.XYZ({
          url,
          projection: "EPSG:3857",
          crossOrigin: "anonymous",
          attributions: attribution,
          maxZoom: 18
        }),
        visible: false
      });
      map.addLayer(layer);
      return layer;
    }

    const satelliteBase = tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      "Tiles &copy; Esri"
    );
    const satelliteLabels = tileLayer(
      "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      "Labels &copy; Esri"
    );
    const mapBase = tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
      "Tiles &copy; Esri"
    );
    const mapLabels = tileLayer(
      "https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
      "Labels &copy; Esri"
    );
    let currentBasemap = "";
    const basemapButtons = Array.from(document.querySelectorAll("[data-basemap]"));

    function setBasemap(type) {
      satelliteBase.setVisible(type === "satellite");
      satelliteLabels.setVisible(type === "satellite");
      mapBase.setVisible(type === "map");
      mapLabels.setVisible(type === "map");
      currentBasemap = type;
      basemapButtons.forEach(button => {
        const isActive = button.dataset.basemap === currentBasemap;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
    }
    setBasemap("map");

    const locationMap = {};
    myLocations.forEach(d => { locationMap[d.name] = d; });

    function curvedTrackCoords(start, end) {
      const pointCount = 96;
      const [startLat, startLng] = start.coords;
      const [endLat, rawEndLng] = end.coords;
      const endLng = startLng + ((rawEndLng - startLng + 540) % 360) - 180;
      const distance = Math.hypot(endLat - startLat, endLng - startLng);
      const lift = Math.min(Math.max(distance * 0.16, 4), 22);
      const controlLat = Math.min(Math.max((startLat + endLat) / 2 + lift, -70), 78);
      const controlLng = (startLng + endLng) / 2;
      const coords = [];
      for (let i = 0; i <= pointCount; i += 1) {
        const t = i / pointCount;
        const lat = ((1 - t) ** 2 * startLat) + (2 * (1 - t) * t * controlLat) + (t ** 2 * endLat);
        const lng = ((1 - t) ** 2 * startLng) + (2 * (1 - t) * t * controlLng) + (t ** 2 * endLng);
        coords.push(mapCoords([lat, lng]));
      }
      return coords;
    }

    const trackFeatures = tracks.map(track => new ol.Feature({
      geometry: new ol.geom.LineString(curvedTrackCoords(locationMap[track.from], locationMap[track.to]))
    }));
    map.addLayer(new ol.layer.Vector({
      source: new ol.source.Vector({ features: trackFeatures, wrapX: true }),
      style: [
        new ol.style.Style({ stroke: new ol.style.Stroke({ color: "rgba(255,255,255,0.78)", width: 4 }) }),
        new ol.style.Style({ stroke: new ol.style.Stroke({
          color: getComputedStyle(document.documentElement).getPropertyValue("--site-pink").trim(), width: 2
        }) })
      ]
    }));

    const markerItems = new Map();
    const timelineItems = new Map();

    function nearestMapCoords(coords) {
      const point = mapCoords(coords);
      const worldOffset = Math.round((view.getCenter()[0] - point[0]) / worldWidth);
      return [point[0] + worldOffset * worldWidth, point[1]];
    }

    function updateMarkerWorlds() {
      markerItems.forEach((marker, name) => {
        marker.setPosition(nearestMapCoords(locationMap[name].coords));
      });
    }

    function timelineSortValue(date) {
      const text = String(date || "");
      if (/present/i.test(text)) return 9999;
      const years = text.match(/\d{4}/g);
      return years ? parseInt(years[years.length - 1], 10) : -Infinity;
    }

    function getTimelineEntries(group) {
      const entries = [];
      const journeyEntries = new Map();

      group.places.forEach(d => {
        if (!d.journey) {
          entries.push({
            key: `place:${d.name}`,
            type: "place",
            date: d.date,
            name: d.name,
            role: d.timelineRole || d.role,
            place: d
          });
          return;
        }

        if (!journeyEntries.has(d.journey.id)) {
          const entry = {
            key: `journey:${d.journey.id}`,
            type: "journey",
            id: d.journey.id,
            date: d.journey.date,
            name: d.journey.name,
            role: d.journey.role,
            places: []
          };
          journeyEntries.set(d.journey.id, entry);
          entries.push(entry);
        }
        journeyEntries.get(d.journey.id).places.push(d);
      });

      if (group.id === "loved" || group.id === "lived") {
        entries.sort((a, b) => timelineSortValue(b.date) - timelineSortValue(a.date));
      }

      return entries;
    }

    function markerHtml(d) {
      return `
        <div class="map-marker map-marker-${d.group}" data-location="${d.name}">
          <span class="map-marker-dot"></span>
        </div>
      `;
    }

    placeGroups.forEach(group => {
      const groupEl = document.createElement("div");
      groupEl.className = "timeline-group";
      groupEl.dataset.group = group.id;

      const groupTitle = document.createElement("div");
      groupTitle.className = "timeline-group-title";
      groupTitle.textContent = group.title;
      groupEl.appendChild(groupTitle);

      if (!group.places.length) {
        const empty = document.createElement("div");
        empty.className = "timeline-group-empty";
        empty.textContent = "Travel places to add later.";
        groupEl.appendChild(empty);
      }

      getTimelineEntries(group).forEach(entry => {
        const item = document.createElement("button");
        item.className = "timeline-item";
        item.type = "button";
        item.innerHTML = `
          <div class="timeline-item-date">${entry.date}</div>
          <div class="timeline-item-name">${entry.name}</div>
          <div class="timeline-item-role">${entry.role}</div>
        `;
        item.addEventListener("click", () => {
          if (entry.type === "journey") {
            setActiveJourney(entry);
          } else {
            setActiveLocation(entry.place);
          }
        });
        groupEl.appendChild(item);
        timelineItems.set(entry.key, item);
      });

      timeline.appendChild(groupEl);
    });

    myLocations.forEach(d => {
      const element = document.createElement("button");
      element.type = "button";
      element.className = "travel-map-marker-icon";
      element.setAttribute("aria-label", d.name);
      element.innerHTML = markerHtml(d);
      element.addEventListener("click", () => setActiveLocation(d));
      const marker = new ol.Overlay({
        element,
        position: nearestMapCoords(d.coords),
        positioning: "center-center",
        stopEvent: true
      });
      map.addOverlay(marker);
      element.parentElement.style.zIndex = d.group === "lived" ? "10" : "0";
      markerItems.set(d.name, marker);
    });
    view.on("change:center", updateMarkerWorlds);

    function setActiveLocation(d, shouldZoom = true) {
      const activeTimelineKey = d.journey ? `journey:${d.journey.id}` : `place:${d.name}`;
      renderCard(d);
      markerItems.forEach((marker, name) => {
        const markerEl = marker.getElement();
        if (markerEl) {
          markerEl.querySelector(".map-marker")?.classList.toggle("active", name === d.name);
        }
      });
      timelineItems.forEach((item, key) => {
        item.classList.toggle("active", key === activeTimelineKey);
      });
      if (shouldZoom) {
        view.animate({ center: nearestMapCoords(d.coords), zoom: 5, duration: 800 });
      }
    }

    function setActiveJourney(entry) {
      renderJourneyCard(entry);
      markerItems.forEach((marker, name) => {
        const markerEl = marker.getElement();
        const isInJourney = entry.places.some(place => place.name === name);
        if (markerEl) {
          markerEl.querySelector(".map-marker")?.classList.toggle("active", isInJourney);
        }
      });
      timelineItems.forEach((item, key) => {
        item.classList.toggle("active", key === entry.key);
      });
      const journeyExtent = ol.extent.boundingExtent(entry.places.map(place => mapCoords(place.coords)));
      const worldOffset = Math.round((view.getCenter()[0] - ol.extent.getCenter(journeyExtent)[0]) / worldWidth);
      journeyExtent[0] += worldOffset * worldWidth;
      journeyExtent[2] += worldOffset * worldWidth;
      view.fit(journeyExtent, {
        maxZoom: 5,
        padding: [48, 48, 48, 48],
        duration: 800
      });
    }

    document.querySelector('[data-map-control="zoom-in"]').addEventListener("click", () => {
      view.animate({ zoom: view.getZoom() + 1, duration: 250 });
    });
    document.querySelector('[data-map-control="zoom-out"]').addEventListener("click", () => {
      view.animate({ zoom: view.getZoom() - 1, duration: 250 });
    });
    document.querySelector('[data-map-control="reset"]').addEventListener("click", () => {
      resetMap(600);
    });
    basemapButtons.forEach(button => {
      button.addEventListener("click", () => {
        setBasemap(button.dataset.basemap);
      });
    });

    setActiveLocation(myLocations.find(location => location.name === "Berkeley") || myLocations[0], false);
})();
</script>

👋🦁Hi! I am a second-year Ph.D. student in Environmental Planning at UC Berkeley, where I am fortunate to be advised by [Prof. Lu Liang](https://sites.google.com/site/liang3mlab/) ([LAEP](https://ced.berkeley.edu/land)) and work closely with [Prof. Emma Pierson](https://people.eecs.berkeley.edu/~emmapierson/) ([EECS](https://eecs.berkeley.edu/), [BAIR](https://bair.berkeley.edu/)).

I develop **trustworthy AI** for **environmental science, planning, and public health**. My methodological research evaluates, adapts, and interprets **vision-language models (VLMs)** and **geospatial foundation models**, with attention to their reliability and alignment with human and societal needs. My applied research measures hazards such as wildfire, extreme heat, and air pollution and assesses population exposure and health impacts, with the goal of informing planning, design, and policy. My recent work spans three areas:

- **Interpreting geospatial foundation models:** SAEarth uses sparse autoencoders and LLM agents to turn Earth embeddings into verifiable concepts, with released models, interpretations, and code ([GitHub](https://github.com/ruaruaxu/saearth), [interactive website](https://saearth.wenruixu.com)).

- **Evaluating VLMs against human judgment:** a psychometric benchmark of spatial abilities ([ACL, 2025](https://aclanthology.org/2025.acl-long.567/)) and human aesthetic trends and biases (under review).

- **Environmental hazards and health:** building-level wildfire hazards with fine-tuned VLMs (Autodesk Fellowship), compound heat–air pollution hazards, 3D urban albedo for cooling ([*Commun. Earth Environ.*, 2026](https://doi.org/10.1038/s43247-026-03952-8)), mobility-driven air pollution ([*SCS*, 2025](https://doi.org/10.1016/j.scs.2025.106411)), and cardiac emergency survival (*Nature Cities*, revision under review).

Previously, I earned my M.Arch. from [Tsinghua University](https://www.tsinghua.edu.cn/en/) in 2025, focusing on urban informatics, with a certificate in Global Private Equity Research ([SEM](https://www.sem.tsinghua.edu.cn/en/)), and my B.Eng. in Architecture with highest distinction from [Tongji University](https://caup.tongji.edu.cn/caupen/main.htm) in 2023, along with a minor in Finance from [Fudan University](https://www.fudan.edu.cn/en/). I also worked as a research intern at Tsinghua [FIB-Lab](https://fi.ee.tsinghua.edu.cn/) ([EE](https://www.ee.tsinghua.edu.cn/en/)), a planning and architectural intern at [THUPDI](http://www.thupdi.com/) and [THAD](https://www.thad.com.cn/), contributing to two built projects, a [university campus](#design/yuyao) in Zhejiang and a [primary school](#design/xicheng) in Beijing, and an equity research intern at [Kaiyuan Securities Research Institute](https://www.kysec.cn/index.php?m=content&c=index&a=lists&catid=107), contributing to an [in-depth report](https://pdf.dfcfw.com/pdf/H3_AP202202081545700060_1.pdf) on the cosmetics industry.

I’m so lucky to have worked with and learned from many wonderful people! **[\[🏅 My collaborators & mentors\]](./people)**.
<br>


## News

{% include_relative _includes/news.md %}

## Selected Work

[View all publications and available PDFs](./publications).<br>
†Equal Contribution, *Corresponding Author

{% include selected_publications.md items=site.data.publications.main %}

## Misc

- I love the 90s Alternative Rock, Britpop, and Classicals (especially in the Impressionism Era), and recently I have been especially into dreampop and shoegaze. My favorite artists include: Blur, Radiohead, 万能青年旅店, Neutral Milk Hotel, The Velvet Underground, Built to Spill, Belle and Sebastian, My Bloody Valentine, Cheer Chen, Olivia Rodrigo… So hard to name them all! Here are my collections on [RateYourMusic](https://rateyourmusic.com/~ruaruaxu) or [Douban](https://www.douban.com/people/xycf/)!
- I watch about 100+ movies each year. **Movies let us live three times more lives.** We can talk on [Letterboxd](https://letterboxd.com/ruaruaxu/) or [Douban](https://www.douban.com/people/xycf/)! My favorite directors are Quentin Tarantino, Woody Allen, David lynch/Fincher... My life movie is "The Lord of The Rings", "Yi Yi" by Edward Yang, and "The Secret Life of Walter Mitty". My favorite TV by now is "ロングバケーション"(Long Vacation).
- Unfortunately I don't have time to read as many books each year, but I'd love to get any recommendations on [Goodreads](https://goodreads.com/ruaruaxu) or [Douban](https://www.douban.com/people/xycf/)! I really admire people who keep up a habit of reading widely and thinking deeply, something that feels especially precious in this day and age.
- I enjoy "city walking" and photography. You can find my photos in my blogs and on [500px](https://500px.com/p/ruaruaxu/galleries/personal-best).
- I am so addicted to tennis. I was a member of the Tsinghua School of Architecture Tennis Team. I've been learning piano since 22 (I can play Chopin's Waltz in A Minor now! Hope I can play Debussy's La Fille aux Cheveux de Lin and Liszt's Liebesträume one day!). I also play guitar and have long hoped to start a band, though it still hasn't happened yet.🎾🎹🎸
- I am a "No spicy, no joy" person, and my "spiritual hometown" is Sichuan.😈
- My nickname is ruarua or rua.😁

<div id='contact'></div>

## Contact

I am always excited to meet fellow researchers with shared interests!<br>
Please feel free to contact me via Email or WeChat.

- **Email:** <span style="color:var(--site-pink);">wenruixu(at)outlook(dot)com</span>
- **WeChat:** <span style="color:var(--site-pink);">ruaruaxu</span>

## Guestbook

{% include_relative _includes/giscus.html %}

<div class="visitor-tracker" aria-hidden="true">
  <img src="https://mapmyvisitors.com/map.png?d=iaPASPcQ0WjfLyPGayaBeBgN2nSY7KSUDzXe9V881tc&cl=ffffff" alt="">
</div>
