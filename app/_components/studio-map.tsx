"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { copy, mapsUrl, studioLocation } from "../_lib/content";
import { useLanguage } from "./language-provider";

const markerIcon = L.divIcon({
  className: "studio-pin",
  html: '<span class="studio-pin-dot"></span>',
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

export function StudioMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { translate } = useLanguage();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const map = L.map(container, {
      center: [studioLocation.lat, studioLocation.lng],
      zoom: studioLocation.zoom,
      scrollWheelZoom: false,
      zoomControl: false,
      attributionControl: true,
    });

    const tileOptions = {
      attribution:
        'Tiles &copy; <a href="https://www.esri.com/">Esri</a>',
      maxNativeZoom: 16,
      maxZoom: 18,
    };

    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
      tileOptions,
    ).addTo(map);

    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
      tileOptions,
    ).addTo(map);

    const marker = L.marker([studioLocation.lat, studioLocation.lng], {
      icon: markerIcon,
      title: "Nails by Alda",
    }).addTo(map);

    marker.on("click", () => {
      window.open(mapsUrl, "_blank", "noopener,noreferrer");
    });

    const resize = () => map.invalidateSize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    return () => {
      observer.disconnect();
      map.remove();
    };
  }, []);

  return (
    <div className="map-block">
      <p className="label">{translate(copy.mapLabel)}</p>
      <div className="map-shell">
        <div
          ref={containerRef}
          className="map-canvas"
          role="img"
          aria-label={`${translate(copy.mapLabel)}: Nails by Alda`}
        />
      </div>
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
        {translate(copy.openMaps)}
      </a>
    </div>
  );
}
