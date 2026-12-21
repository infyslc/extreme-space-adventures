"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LaunchSite } from "@/lib/content";

const MILE = 1609.344;

function popupContent(site: LaunchSite) {
  const root = document.createElement("div");
  const h = document.createElement("p");
  h.className = "launch-popup-title";
  h.textContent = site.name;
  root.appendChild(h);
  if (site.approximate) {
    const a = document.createElement("p");
    a.className = "launch-popup-meta";
    a.textContent = "Approximate area";
    root.appendChild(a);
  }
  const sum = document.createElement("p");
  sum.textContent = site.summary;
  root.appendChild(sum);
  for (const l of site.launches) {
    const box = document.createElement("div");
    box.className = "launch-popup-launch";
    const t = document.createElement("p");
    t.className = "launch-popup-name";
    t.textContent = l.project ?? "Launch";
    box.appendChild(t);
    if (l.note) {
      const n = document.createElement("p");
      n.textContent = l.note;
      box.appendChild(n);
    }
    const facts = [l.year && `Year: ${l.year}`, l.altitude && `Altitude: ${l.altitude}`].filter(Boolean) as string[];
    for (const f of facts) {
      const p = document.createElement("p");
      p.textContent = f;
      box.appendChild(p);
    }
    if (l.landing) {
      const p = document.createElement("p");
      p.textContent = l.landing;
      box.appendChild(p);
    }
    root.appendChild(box);
  }
  return root;
}

export default function LaunchMapCanvas({ sites }: { sites: LaunchSite[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const map = L.map(el, {
      scrollWheelZoom: false,
      dragging: !L.Browser.mobile,
      zoomSnap: 0.25,
      worldCopyJump: false,
    });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 12,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    const bounds = L.latLngBounds([]);
    for (const site of sites) {
      const here = L.latLng(site.lat, site.lon);
      bounds.extend(here);
      if (site.approximate && site.radiusMiles) {
        L.circle(here, {
          radius: site.radiusMiles * MILE,
          color: "#ffb36b",
          weight: 1.5,
          dashArray: "6 6",
          fillColor: "#ffb36b",
          fillOpacity: 0.08,
          interactive: false,
        }).addTo(map);
        bounds.extend(here.toBounds(site.radiusMiles * MILE * 2));
      }
      for (const l of site.launches) {
        const lp = l.landingPoint;
        if (!lp) continue;
        const land = L.latLng(lp.lat, lp.lon);
        bounds.extend(land);
        L.polyline([here, land], { color: "#5fd4c8", weight: 1.5, dashArray: "5 7", opacity: 0.7, interactive: false }).addTo(map);
        L.circleMarker(land, {
          radius: lp.exact ? 6 : 7,
          color: "#5fd4c8",
          weight: 2,
          fillColor: lp.exact ? "#5fd4c8" : "#03050b",
          fillOpacity: 0.9,
        })
          .bindTooltip(l.project ?? "Landing", { direction: "top", offset: [0, -6] })
          .bindPopup(() => {
            const box = document.createElement("div");
            const t = document.createElement("p");
            t.className = "launch-popup-name";
            t.textContent = `${l.project ?? "Launch"}: landing`;
            const p = document.createElement("p");
            p.textContent = lp.label;
            box.append(t, p);
            return box;
          })
          .addTo(map);
      }
      L.marker(here, {
        title: site.approximate ? `${site.name} (approximate area)` : site.name,
        alt: `Launch site: ${site.name}`,
        icon: L.divIcon({
          className: `launch-pin${site.approximate ? " launch-pin-approx" : ""}`,
          html: "<span></span>",
          iconSize: [26, 26],
          iconAnchor: [13, 13],
          popupAnchor: [0, -14],
        }),
      })
        .bindTooltip(site.name, { direction: "top", offset: [0, -12] })
        .bindPopup(() => popupContent(site), { maxWidth: 280, maxHeight: 260, autoPanPadding: [16, 16] })
        .addTo(map);
    }
    map.fitBounds(bounds, { padding: [28, 28] });

    return () => {
      map.remove();
    };
  }, [sites]);

  return <div ref={ref} className="launch-map h-full w-full" role="region" aria-label="Map of our launch sites. A list of the same launches follows the map." />;
}
