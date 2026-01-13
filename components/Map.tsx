'use client';

import React, { useRef, useEffect } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// Get Mapbox access token from environment variable
const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

export default function Map() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (map.current) return; // Initialize map only once
    
    // Check if token is available
    if (!MAPBOX_TOKEN) {
      console.error('Mapbox token is not available');
      return;
    }

    mapboxgl.accessToken = MAPBOX_TOKEN;

    if (mapContainer.current) {
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/streets-v12', // Back to streets style
        center: [-74.5, 40], // Starting position [lng, lat]
        zoom: 9,
      });

      // Add error handling
      map.current.on('error', (e) => {
        console.error('Mapbox error:', e.error);
      });

      map.current.on('load', () => {
        console.log('Map loaded successfully');
      });

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

      // Add a marker at the center
      new mapboxgl.Marker()
        .setLngLat([-74.5, 40])
        .addTo(map.current);
    }

    // Clean up on unmount
    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  return <div ref={mapContainer} className="w-full h-full" />;
}
