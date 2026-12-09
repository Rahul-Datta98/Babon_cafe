import React, { useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { BABONS_CAFE_INFO } from '../data/cafeData';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

const BabonsCafeMarker: React.FC = () => {
  const [infoOpen, setInfoOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={BABONS_CAFE_INFO.coordinates}
        title="Babons Cafe — Ramnagar Road No. 3, Agartala"
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#784B29"
          borderColor="#F2E5BC"
          glyphColor="#F2E5BC"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#784B29] font-sans">
            <p className="font-bold text-sm text-[#42230E]">{BABONS_CAFE_INFO.name}</p>
            <p className="text-xs text-[#784B29]/85 mt-0.5 leading-snug">
              {BABONS_CAFE_INFO.fullAddress}
            </p>
            <p className="text-[11px] text-[#9B663A] font-semibold mt-1">
              Mon–Sat · 10 AM–2 PM &amp; 5 PM–10 PM
            </p>
            <a
              href={BABONS_CAFE_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-[#784B29] underline hover:text-[#FE750C]"
            >
              <span>Directions on Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const BabonsMap: React.FC = () => {
  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="w-full h-[320px] sm:h-[390px] lg:h-[440px] rounded-[28px] bg-[#784B29] text-[#F2E5BC] flex flex-col items-center justify-center p-6 text-center gap-3">
        <MapPin className="w-7 h-7 text-[#FFDBC6]" aria-hidden="true" />
        <p className="font-display text-2xl font-black">Babons Cafe — Ramnagar, Agartala</p>
        <p className="text-xs text-[#F2E5BC]/80 max-w-[34ch]">
          {BABONS_CAFE_INFO.fullAddress} ({BABONS_CAFE_INFO.coordinatesLabel})
        </p>
        <a
          href={BABONS_CAFE_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F2E5BC] text-[#784B29] text-xs font-extrabold uppercase tracking-wider hover:bg-white transition-colors"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-[320px] sm:h-[390px] lg:h-[440px] rounded-[28px] overflow-hidden border-2 border-[#784B29]/15 shadow-[0_22px_54px_rgba(66,35,14,0.12)]"
      data-testid="babons-google-map"
    >
      <APIProvider
        apiKey={GOOGLE_MAPS_API_KEY}
        libraries={['marker']}
        language="en"
        region="IN"
      >
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={BABONS_CAFE_INFO.coordinates}
          defaultZoom={17}
          gestureHandling="cooperative"
          mapTypeControl={false}
          streetViewControl={false}
          fullscreenControl={true}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <BabonsCafeMarker />
        </GoogleMap>
      </APIProvider>
    </div>
  );
};
