"use client";

import { ReactNode, useEffect } from "react";
import { MapContainer, TileLayer, ZoomControl, useMap } from "react-leaflet";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";

type Props = {
  onReady?: (map: LeafletMap) => void;
  children?: ReactNode;
};

function MapReady({ onReady }: { onReady?: (m: LeafletMap) => void }) {
  const map = useMap();
  useEffect(() => { onReady?.(map); }, [map, onReady]);
  return null;
}

// 첫 프레임부터 라오스가 보이도록 초기 뷰를 라오스에 맞춘다(CountryLayer가 곧바로 정확히 맞춰 준다).
const INITIAL_CENTER: [number, number] = [18.2, 103.9];
const INITIAL_ZOOM = 6;

export default function MapBase({ onReady, children }: Props) {
  return (
    <MapContainer
      className={
        // 라운드 + 오버플로 클립 + iOS/Safari 강제 마스크(클립 안정화)
        "h-full w-full rounded-2xl overflow-hidden " +
        "[mask-image:linear-gradient(black,black)]"
      }
      style={{
        // 일부 브라우저에서 transform 자식까지 확실히 자르기
        clipPath: "inset(0 round 16px)",
      }}
      center={INITIAL_CENTER}
      zoom={INITIAL_ZOOM}
      zoomControl={false}
    >
      {/* 왼쪽 위는 주소 바가 쓰므로 줌 버튼은 오른쪽 아래 */}
      <ZoomControl position="bottomright" />

      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapReady onReady={onReady} />
      {children}
    </MapContainer>
  );
}
