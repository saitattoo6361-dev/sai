import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Check,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  DEFAULT_BUSINESS_HOURS,
  STUDIO_INFO,
  type BusinessHour,
} from '../data/studioData';

const HOURS_STORAGE_KEY = 'sai_tatoo_business_hours_v1';
const INITIAL_VIEWPORT_CENTER = { lat: 13.0285, lng: 77.6612 };

interface VerifiedPlaceState {
  displayName?: string;
  formattedAddress?: string;
  googleMapsURI?: string;
  location?: { lat: number; lng: number };
}

interface StudioMapCanvasProps {
  query: string;
  onPlaceResolved: (place: VerifiedPlaceState | null) => void;
}

function StudioMapCanvas({ query, onPlaceResolved }: StudioMapCanvasProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [verifiedPlace, setVerifiedPlace] = useState<VerifiedPlaceState | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const callbackRef = useRef(onPlaceResolved);
  callbackRef.current = onPlaceResolved;

  useEffect(() => {
    if (!placesLib || !query) return;
    if (lastFetchedKeyRef.current === query) return;
    if (inFlightRef.current?.key === query) return;

    let cancelled = false;

    const runLookup = async () => {
      try {
        const result = await placesLib.Place.searchByText({
          textQuery: query,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
        });

        if (cancelled) return;
        lastFetchedKeyRef.current = query;

        const first = result.places?.[0];
        if (first && first.location) {
          const lat = first.location.lat();
          const lng = first.location.lng();
          const resolved: VerifiedPlaceState = {
            displayName: first.displayName ?? undefined,
            formattedAddress: first.formattedAddress ?? undefined,
            googleMapsURI: first.googleMapsURI ?? undefined,
            location: { lat, lng },
          };
          setVerifiedPlace(resolved);
          callbackRef.current(resolved);
          if (map) {
            map.panTo({ lat, lng });
            map.setZoom(16);
          }
        } else {
          callbackRef.current(null);
        }
      } catch (err) {
        if (cancelled) return;
        lastFetchedKeyRef.current = query;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        callbackRef.current(null);
      } finally {
        if (inFlightRef.current?.key === query) {
          inFlightRef.current = null;
        }
      }
    };

    const promise = runLookup();
    inFlightRef.current = { key: query, promise };

    return () => {
      cancelled = true;
    };
  }, [placesLib, query, map]);

  return (
    <GoogleMap
      defaultCenter={INITIAL_VIEWPORT_CENTER}
      defaultZoom={14}
      mapId="DEMO_MAP_ID"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      gestureHandling="cooperative"
      streetViewControl={false}
      mapTypeControl={false}
      colorScheme="LIGHT"
      className="w-full h-full"
    >
      {verifiedPlace?.location && (
        <AdvancedMarker
          position={verifiedPlace.location}
          title={verifiedPlace.displayName || STUDIO_INFO.name}
        >
          <Pin
            background="#111111"
            borderColor="#9E7A38"
            glyphColor="#E0C48D"
          />
        </AdvancedMarker>
      )}
    </GoogleMap>
  );
}

export function LocationSection() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [resolvedPlace, setResolvedPlace] = useState<VerifiedPlaceState | null>(null);
  const [hours, setHours] = useState<BusinessHour[]>(() => {
    try {
      const saved = localStorage.getItem(HOURS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage access errors
    }
    return DEFAULT_BUSINESS_HOURS;
  });
  const [editingHours, setEditingHours] = useState(false);
  const [draftHours, setDraftHours] = useState<BusinessHour[]>(hours);

  const handleStartEditHours = () => {
    setDraftHours(hours.map((h) => ({ ...h })));
    setEditingHours(true);
  };

  const handleSaveHours = () => {
    setHours(draftHours);
    try {
      localStorage.setItem(HOURS_STORAGE_KEY, JSON.stringify(draftHours));
    } catch {
      // Ignore storage access errors
    }
    setEditingHours(false);
  };

  const handleResetHours = () => {
    setHours(DEFAULT_BUSINESS_HOURS);
    setDraftHours(DEFAULT_BUSINESS_HOURS);
    try {
      localStorage.removeItem(HOURS_STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    setEditingHours(false);
  };

  const directionsUrl =
    resolvedPlace?.googleMapsURI ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      STUDIO_INFO.mapsSearchQuery
    )}`;

  return (
    <section
      id="contact"
      className="bg-white text-[#111111] py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#9E7A38] mb-3">
              Visit The Studio
            </p>
            <h2 className="text-[#111111] text-[clamp(1.85rem,3.2vw,2.6rem)] font-bold leading-[1.15] text-balance">
              Location &amp; Contact
            </h2>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#9E7A38] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Studio Details + Editable Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.08em] text-[#111111]">
                  {STUDIO_INFO.name}
                </h3>
                <div className="mt-3 flex items-start gap-3 text-sm text-[#4A4640]">
                  <MapPin
                    className="w-4 h-4 text-[#9E7A38] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p>{resolvedPlace?.formattedAddress || STUDIO_INFO.area}</p>
                    {resolvedPlace?.displayName && (
                      <p className="text-xs text-[#7D776D] mt-1">
                        Listed on Google Maps as {resolvedPlace.displayName}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-3.5 text-sm">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#9E7A38] shrink-0" aria-hidden="true" />
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="text-[#111111] font-medium hover:text-[#9E7A38] transition-colors tabular-nums"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-[#9E7A38] shrink-0" aria-hidden="true" />
                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#4A4640] hover:text-[#9E7A38] transition-colors"
                  >
                    {STUDIO_INFO.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
                    'Hello SAI TATOO, I would like to enquire about booking a tattoo session.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp px-7 py-3.5 text-xs whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* Editable Business Hours */}
            <div className="pt-4">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#9E7A38]" aria-hidden="true" />
                  <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#111111]">
                    Business Hours
                  </h4>
                </div>

                {!editingHours ? (
                  <button
                    type="button"
                    onClick={handleStartEditHours}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9E7A38] hover:text-[#111111] transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" aria-hidden="true" />
                    <span>Edit Hours</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-3 text-xs font-medium">
                    <button
                      type="button"
                      onClick={handleSaveHours}
                      className="inline-flex items-center gap-1 text-[#1D8047] hover:text-[#111111] cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Save</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingHours(false)}
                      className="inline-flex items-center gap-1 text-[#59554D] hover:text-[#111111] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Cancel</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-2.5">
                {(editingHours ? draftHours : hours).map((entry, idx) => (
                  <div
                    key={entry.day}
                    className="flex items-center justify-between gap-4 text-xs sm:text-sm py-1.5"
                  >
                    <span className="text-[#59554D] shrink-0">{entry.day}</span>
                    {editingHours ? (
                      <input
                        type="text"
                        aria-label={`${entry.day} hours`}
                        value={entry.hours}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftHours((prev) =>
                            prev.map((row, i) => (i === idx ? { ...row, hours: val } : row))
                          );
                        }}
                        className="w-52 px-3 py-1.5 rounded-lg text-right text-xs bg-[#F4F2EE] text-[#111111] focus:ring-2 focus:ring-[#9E7A38]/40 focus:outline-none tabular-nums"
                      />
                    ) : (
                      <span className="text-[#111111] text-right tabular-nums">
                        {entry.hours}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {editingHours && (
                <button
                  type="button"
                  onClick={handleResetHours}
                  className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.1em] uppercase text-[#59554D] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Reset Default Hours</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Live Google Maps Viewport */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="w-full h-[380px] sm:h-[440px] lg:h-full lg:min-h-[490px] rounded-[28px] overflow-hidden shadow-[0_14px_38px_rgba(17,17,17,0.08)] bg-[#F7F6F3]">
              <div className="relative w-full h-full">
                {apiKey ? (
                  <APIProvider apiKey={apiKey} language="en" region="IN">
                    <StudioMapCanvas
                      query={STUDIO_INFO.mapsSearchQuery}
                      onPlaceResolved={setResolvedPlace}
                    />
                  </APIProvider>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <MapPin className="w-8 h-8 text-[#9E7A38] mb-3" aria-hidden="true" />
                    <p className="font-display text-2xl text-[#111111]">{STUDIO_INFO.name}</p>
                    <p className="text-sm text-[#59554D] mt-1 max-w-sm">{STUDIO_INFO.area}</p>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 btn-secondary px-6 py-2.5 text-xs"
                    >
                      <span>View on Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
