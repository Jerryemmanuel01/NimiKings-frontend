"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  Video,
  Camera,
  ShieldCheck,
  Maximize2,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Grid2X2,
  Square,
  Eye,
  EyeOff,
  Wifi,
  BatteryCharging,
  Moon,
  Sun,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Building2,
  Clock,
  Activity,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Lock,
  Plus,
  X,
  Radio,
  Sparkles,
  Download,
} from "lucide-react";
import {
  MOCK_SURVEILLANCE_CAMERAS,
  MOCK_SURVEILLANCE_EVENTS,
} from "@/lib/data/surveillanceMock";
import {
  SurveillanceCamera,
  SurveillanceMotionEvent,
  MotionEventType,
} from "@/types/surveillance";

type ViewMode = "single" | "grid";
type EventFilter = "ALL" | MotionEventType;

export default function CustomerSurveillancePage() {
  const [cameras] = useState<SurveillanceCamera[]>(MOCK_SURVEILLANCE_CAMERAS);
  const [events] = useState<SurveillanceMotionEvent[]>(MOCK_SURVEILLANCE_EVENTS);

  const [selectedPropertyId, setSelectedPropertyId] = useState<string>("ALL");
  const [selectedCameraId, setSelectedCameraId] = useState<string>(
    MOCK_SURVEILLANCE_CAMERAS[0]?.id || ""
  );
  const [viewMode, setViewMode] = useState<ViewMode>("single");

  // Live player controls
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isNightVision, setIsNightVision] = useState(false);
  const [showHud, setShowHud] = useState(true);
  const [isFullscreenOpen, setIsFullscreenOpen] = useState(false);

  // Interactive PTZ (Pan / Tilt / Zoom) state
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  // Snapshot flash & toast feedback
  const [snapshotFlash, setSnapshotFlash] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Activity feed & modals
  const [eventFilter, setEventFilter] = useState<EventFilter>("ALL");
  const [selectedEvent, setSelectedEvent] =
    useState<SurveillanceMotionEvent | null>(null);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [installForm, setInstallForm] = useState({
    propertyName: "",
    cameraZone: "Main Perimeter Gate",
    notes: "",
  });

  // Hydration-safe live WAT clock (initialized strictly on client)
  const [liveTimestamp, setLiveTimestamp] = useState<string>("--:--:-- WAT");
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = now.toLocaleString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });
      setLiveTimestamp(`${formatted} WAT`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  // Unique properties list for filter pills
  const monitoredProperties = useMemo(() => {
    const map = new Map<
      string,
      { id: string; title: string; code: string; location: string }
    >();
    cameras.forEach((cam) => {
      if (!map.has(cam.propertyId)) {
        map.set(cam.propertyId, {
          id: cam.propertyId,
          title: cam.propertyTitle,
          code: cam.propertyCode,
          location: cam.location,
        });
      }
    });
    return Array.from(map.values());
  }, [cameras]);

  const filteredCameras = useMemo(() => {
    if (selectedPropertyId === "ALL") return cameras;
    return cameras.filter((c) => c.propertyId === selectedPropertyId);
  }, [cameras, selectedPropertyId]);

  const activeCamera = useMemo(() => {
    return (
      filteredCameras.find((c) => c.id === selectedCameraId) ||
      filteredCameras[0] ||
      cameras[0]
    );
  }, [filteredCameras, selectedCameraId, cameras]);

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      const matchesProperty =
        selectedPropertyId === "ALL" ||
        cameras.find((c) => c.id === ev.cameraId)?.propertyId ===
          selectedPropertyId;
      const matchesType = eventFilter === "ALL" || ev.type === eventFilter;
      return matchesProperty && matchesType;
    });
  }, [events, selectedPropertyId, eventFilter, cameras]);

  const stats = useMemo(() => {
    const online = cameras.filter((c) => c.status === "ONLINE").length;
    const recording = cameras.filter((c) => c.isRecording).length;
    return {
      total: cameras.length,
      online,
      recording,
      propertiesCount: monitoredProperties.length,
    };
  }, [cameras, monitoredProperties]);

  // Reset PTZ when switching camera
  const handleSelectCamera = (camId: string) => {
    setSelectedCameraId(camId);
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const handlePan = (dx: number, dy: number) => {
    if (!activeCamera?.ptzCapable) return;
    setPanOffset((prev) => ({
      x: Math.max(-20, Math.min(20, prev.x + dx)),
      y: Math.max(-15, Math.min(15, prev.y + dy)),
    }));
  };

  const handleZoom = (delta: number) => {
    if (!activeCamera?.ptzCapable) return;
    setZoomLevel((prev) => {
      const next = Number(Math.max(1, Math.min(2.5, prev + delta)).toFixed(2));
      if (next === 1) setPanOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const handleCaptureSnapshot = () => {
    if (!activeCamera || activeCamera.status !== "ONLINE") return;
    setSnapshotFlash(true);
    setTimeout(() => setSnapshotFlash(false), 220);
    triggerToast(
      `Snapshot captured from ${activeCamera.cameraCode} (${activeCamera.name})`
    );
  };

  const handleInstallRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!installForm.propertyName.trim()) return;
    setIsInstallModalOpen(false);
    triggerToast(
      `CCTV installation request queued for "${installForm.propertyName}". Our security engineering desk will contact you.`
    );
    setInstallForm({
      propertyName: "",
      cameraZone: "Main Perimeter Gate",
      notes: "",
    });
  };

  const renderCameraViewport = (
    cam: SurveillanceCamera,
    options?: { compact?: boolean; interactive?: boolean }
  ) => {
    const compact = options?.compact ?? false;
    const interactive = options?.interactive ?? false;
    const isOnline = cam.status === "ONLINE";

    return (
      <div
        className={`relative w-full overflow-hidden bg-[#0A0E0D] select-none ${
          compact ? "aspect-video rounded-xl" : "aspect-video rounded-2xl"
        } border border-white/10 shadow-2xl group`}
      >
        {/* Snapshot flash overlay */}
        {interactive && snapshotFlash && (
          <div className="absolute inset-0 z-40 bg-white/80 pointer-events-none transition-opacity" />
        )}

        {/* Camera visual feed / offline screen */}
        {isOnline ? (
          <div className="relative w-full h-full overflow-hidden">
            <img
              src={cam.previewImage}
              alt={cam.name}
              className={`w-full h-full object-cover transition-all duration-300 ${
                !isPlaying ? "brightness-50 blur-[1px]" : ""
              } ${
                isNightVision
                  ? "grayscale contrast-125 brightness-90 sepia-[0.25] hue-rotate-[75deg]"
                  : "contrast-[1.04]"
              }`}
              style={
                interactive
                  ? {
                      transform: `scale(${zoomLevel}) translate(${panOffset.x}%, ${panOffset.y}%)`,
                    }
                  : undefined
              }
            />

            {/* Subtle CCTV scanline & vignette overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-25"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0px, rgba(0,0,0,0.35) 1px, transparent 1px, transparent 3px)",
              }}
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/75 via-transparent to-black/55" />

            {/* Paused indicator */}
            {!isPlaying && (
              <div className="absolute inset-0 z-20 flex items-center justify-center">
                <button
                  onClick={() => setIsPlaying(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/75 hover:bg-green text-white text-xs font-bold border border-gold/40 backdrop-blur-md transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 text-gold fill-gold" />
                  <span>Resume Live Feed</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-gradient-to-b from-[#111615] to-[#090C0B]">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-400/30 flex items-center justify-center mb-3">
              <AlertTriangle className="w-6 h-6 text-amber-400" />
            </div>
            <p className="text-sm font-bold text-white">
              {cam.status === "MAINTENANCE"
                ? "Scheduled Solar & Lens Calibration"
                : "Camera Feed Temporarily Offline"}
            </p>
            <p className="text-xs text-white/60 max-w-sm mt-1">
              {cam.cameraCode} at {cam.propertyTitle} is performing automated
              diagnostics. Cloud recordings remain intact.
            </p>
            {interactive && (
              <button
                onClick={() =>
                  triggerToast(`Diagnostic ping sent to ${cam.cameraCode}.`)
                }
                className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-gold" />
                <span>Ping Camera Unit</span>
              </button>
            )}
          </div>
        )}

        {/* HUD Top Bar */}
        {showHud && (
          <div className="absolute top-0 inset-x-0 z-20 p-3 sm:p-4 flex items-start justify-between gap-2 pointer-events-none">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {isOnline ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-red-600/90 text-white text-[10px] font-extrabold uppercase tracking-widest shadow">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    {isPlaying ? "LIVE • REC" : "PAUSED"}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-500/90 text-black text-[10px] font-extrabold uppercase tracking-widest">
                    {cam.status}
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md text-gold font-mono text-[10px] font-bold border border-gold/30">
                  {cam.cameraCode}
                </span>
                {!compact && (
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-md text-white/90 font-mono text-[10px] border border-white/15">
                    {cam.resolution} • {cam.fps} FPS
                  </span>
                )}
              </div>
              <div className="text-white font-semibold text-xs sm:text-sm drop-shadow">
                {cam.name}
              </div>
              {!compact && (
                <div className="text-[11px] text-white/75 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-gold" />
                  <span>
                    {cam.propertyTitle} — {cam.location}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <div className="px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md font-mono text-[10px] sm:text-[11px] text-white/95 border border-white/15">
                {liveTimestamp}
              </div>
              {!compact && (
                <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-md bg-black/55 backdrop-blur-md text-[10px] text-white/85 border border-white/10">
                  <span className="inline-flex items-center gap-1">
                    <Wifi className="w-3 h-3 text-emerald-400" />
                    {cam.signalStrengthPct}%
                  </span>
                  <span className="text-white/30">|</span>
                  <span className="inline-flex items-center gap-1">
                    <BatteryCharging className="w-3 h-3 text-gold" />
                    Solar {cam.solarBatteryPct}%
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* HUD Bottom Control Bar (Interactive single view) */}
        {interactive && (
          <div className="absolute bottom-0 inset-x-0 z-20 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsPlaying((p) => !p)}
                disabled={!isOnline}
                title={isPlaying ? "Pause stream" : "Resume stream"}
                className="p-2 rounded-lg bg-black/70 hover:bg-green text-white border border-white/15 transition-colors disabled:opacity-40 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 text-gold" />
                )}
              </button>

              <button
                onClick={() => setIsMuted((m) => !m)}
                disabled={!isOnline || !cam.audioEnabled}
                title={
                  cam.audioEnabled
                    ? isMuted
                      ? "Unmute site microphone"
                      : "Mute site microphone"
                    : "Audio disabled on this camera"
                }
                className="p-2 rounded-lg bg-black/70 hover:bg-green text-white border border-white/15 transition-colors disabled:opacity-40 cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4 text-gold" />
                )}
              </button>

              <button
                onClick={() => setIsNightVision((nv) => !nv)}
                disabled={!isOnline}
                title="Toggle Infrared Night Vision Mode"
                className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[11px] font-bold border transition-colors disabled:opacity-40 cursor-pointer ${
                  isNightVision
                    ? "bg-emerald-950/90 text-emerald-300 border-emerald-400/50"
                    : "bg-black/70 hover:bg-green text-white border-white/15"
                }`}
              >
                {isNightVision ? (
                  <Moon className="w-3.5 h-3.5" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-gold" />
                )}
                <span className="hidden sm:inline">
                  {isNightVision ? "IR Night" : "Day Color"}
                </span>
              </button>

              <button
                onClick={handleCaptureSnapshot}
                disabled={!isOnline}
                title="Capture Encrypted Snapshot"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-black/70 hover:bg-green text-white text-[11px] font-bold border border-white/15 transition-colors disabled:opacity-40 cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 text-gold" />
                <span className="hidden sm:inline">Snapshot</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {cam.ptzCapable && isOnline && (
                <div className="hidden md:flex items-center gap-1 px-2 py-1 rounded-lg bg-black/70 border border-white/15 text-white text-[11px] font-mono">
                  <button
                    onClick={() => handleZoom(-0.25)}
                    className="p-1 hover:text-gold cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-[10px]">
                    {zoomLevel.toFixed(2)}x
                  </span>
                  <button
                    onClick={() => handleZoom(0.25)}
                    className="p-1 hover:text-gold cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <button
                onClick={() => setShowHud((h) => !h)}
                title={showHud ? "Hide HUD Overlay" : "Show HUD Overlay"}
                className="p-2 rounded-lg bg-black/70 hover:bg-green text-white border border-white/15 transition-colors cursor-pointer"
              >
                {showHud ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4 text-gold" />
                )}
              </button>

              <button
                onClick={() => setIsFullscreenOpen(true)}
                title="Expand Fullscreen Monitor"
                className="p-2 rounded-lg bg-black/70 hover:bg-green text-white border border-white/15 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-gold" />
              </button>
            </div>
          </div>
        )}

        {/* Compact click-to-focus button in Grid mode */}
        {compact && (
          <button
            onClick={() => {
              handleSelectCamera(cam.id);
              setViewMode("single");
            }}
            className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/75 hover:bg-green text-white text-[11px] font-bold border border-white/20 backdrop-blur-md transition-all cursor-pointer"
          >
            <Maximize2 className="w-3 h-3 text-gold" />
            <span>Focus Feed</span>
          </button>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md bg-[#0A6033] text-white px-4 py-3 rounded-xl border border-[#C9A84C]/50 shadow-2xl flex items-center gap-2.5 text-xs font-semibold">
          <CheckCircle2 className="w-4 h-4 text-[#C9A84C] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ======================================================== */}
      {/* 1. INSTITUTIONAL SURVEILLANCE HEADER                     */}
      {/* ======================================================== */}
      <div className="relative rounded-2xl bg-green text-white p-6 sm:p-8 border border-gold/30 shadow-xl overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#C9A84C 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold-light text-[11px] font-bold uppercase tracking-wider">
                <Video className="w-3.5 h-3.5" />
                <span>24/7 Encrypted Property CCTV</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  {stats.online}/{stats.total} Cameras Online
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/85 text-[11px] font-semibold">
                <Radio className="w-3 h-3 text-gold" />
                <span>Live Stream API Ready</span>
              </span>
            </div>

            <h1 className="font-serif-display text-2xl sm:text-3xl text-white tracking-tight">
              Live Property Surveillance Console
            </h1>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl">
              View real-time CCTV feeds mounted directly on your acquired plots,
              perimeter gates, and active construction sites — powered by
              solar-backed 4K IP cameras with encrypted cloud retention.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl px-4 py-3 text-left">
              <div className="text-[10px] font-bold uppercase tracking-wider text-gold-light">
                Monitored Assets
              </div>
              <div className="text-xl font-serif-display font-bold text-white">
                {stats.propertiesCount} Properties
              </div>
              <div className="text-[11px] text-white/70">
                30-Day Encrypted Cloud DVR
              </div>
            </div>

            <button
              onClick={() => setIsInstallModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-xs bg-gold text-text-primary hover:bg-gold-light transition-all shadow-md cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Request Camera Mount</span>
            </button>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 2. TOOLBAR: PROPERTY FILTER & VIEW MODE SWITCHER         */}
      {/* ======================================================== */}
      <div className="bg-white rounded-2xl border border-[#E8E6DF] p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1 flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-[#0A6033]" />
            Property:
          </span>
          <button
            onClick={() => setSelectedPropertyId("ALL")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              selectedPropertyId === "ALL"
                ? "bg-[#0A6033] text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Monitored ({cameras.length})
          </button>
          {monitoredProperties.map((prop) => (
            <button
              key={prop.id}
              onClick={() => setSelectedPropertyId(prop.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedPropertyId === prop.id
                  ? "bg-[#0A6033] text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {prop.title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 self-end md:self-auto">
          <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
            <button
              onClick={() => setViewMode("single")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === "single"
                  ? "bg-white text-[#0A6033] shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Square className="w-3.5 h-3.5" />
              <span>Focused View</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-white text-[#0A6033] shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Grid2X2 className="w-3.5 h-3.5" />
              <span>Quad Wall</span>
            </button>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. LIVE FEED VIEWPORT (SINGLE FOCUS OR QUAD WALL)        */}
      {/* ======================================================== */}
      {viewMode === "single" && activeCamera ? (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Primary CCTV Monitor */}
          <div className="xl:col-span-8 space-y-4">
            {renderCameraViewport(activeCamera, { interactive: true })}

            {/* Telemetry & PTZ Control Deck */}
            <div className="bg-white rounded-2xl border border-[#E8E6DF] p-5 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Protocol
                  </span>
                  <span className="text-xs font-bold text-[#1C1916] flex items-center gap-1 mt-0.5">
                    <Lock className="w-3 h-3 text-[#0A6033]" />
                    {activeCamera.streamProtocol} TLS
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Solar Power
                  </span>
                  <span className="text-xs font-bold text-[#1C1916] flex items-center gap-1 mt-0.5">
                    <BatteryCharging className="w-3 h-3 text-[#C9A84C]" />
                    {activeCamera.solarBatteryPct}% Charged
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Uplink Signal
                  </span>
                  <span className="text-xs font-bold text-[#1C1916] flex items-center gap-1 mt-0.5">
                    <Wifi className="w-3 h-3 text-emerald-600" />
                    {activeCamera.signalStrengthPct}% 4G/LTE
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    30d Uptime
                  </span>
                  <span className="text-xs font-bold text-[#0A6033] flex items-center gap-1 mt-0.5">
                    <Activity className="w-3 h-3" />
                    {activeCamera.uptimePct}%
                  </span>
                </div>
              </div>

              {/* PTZ Directional Pad */}
              <div className="md:col-span-5 flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-5">
                <div>
                  <div className="text-xs font-bold text-[#1C1916]">
                    PTZ Camera Gimbal
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {activeCamera.ptzCapable
                      ? `Zoom ${zoomLevel.toFixed(2)}x • Pan/Tilt Ready`
                      : "Fixed Wide-Angle Lens"}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="grid grid-cols-3 gap-1">
                    <div />
                    <button
                      disabled={
                        !activeCamera.ptzCapable ||
                        activeCamera.status !== "ONLINE"
                      }
                      onClick={() => handlePan(0, 5)}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-[#0A6033] hover:text-white flex items-center justify-center text-slate-700 disabled:opacity-35 transition-colors cursor-pointer"
                      title="Tilt Up"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <div />
                    <button
                      disabled={
                        !activeCamera.ptzCapable ||
                        activeCamera.status !== "ONLINE"
                      }
                      onClick={() => handlePan(5, 0)}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-[#0A6033] hover:text-white flex items-center justify-center text-slate-700 disabled:opacity-35 transition-colors cursor-pointer"
                      title="Pan Left"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      disabled={
                        !activeCamera.ptzCapable ||
                        activeCamera.status !== "ONLINE"
                      }
                      onClick={() => {
                        setZoomLevel(1);
                        setPanOffset({ x: 0, y: 0 });
                      }}
                      className="w-7 h-7 rounded-lg bg-[#0A6033]/10 hover:bg-[#0A6033] hover:text-white flex items-center justify-center text-[#0A6033] disabled:opacity-35 transition-colors cursor-pointer"
                      title="Reset Position"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                    <button
                      disabled={
                        !activeCamera.ptzCapable ||
                        activeCamera.status !== "ONLINE"
                      }
                      onClick={() => handlePan(-5, 0)}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-[#0A6033] hover:text-white flex items-center justify-center text-slate-700 disabled:opacity-35 transition-colors cursor-pointer"
                      title="Pan Right"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <div />
                    <button
                      disabled={
                        !activeCamera.ptzCapable ||
                        activeCamera.status !== "ONLINE"
                      }
                      onClick={() => handlePan(0, -5)}
                      className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-[#0A6033] hover:text-white flex items-center justify-center text-slate-700 disabled:opacity-35 transition-colors cursor-pointer"
                      title="Tilt Down"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <div />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mounted Camera Fleet Switcher */}
          <div className="xl:col-span-4 bg-white rounded-2xl border border-[#E8E6DF] p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <div>
                <h2 className="font-serif-display font-bold text-base text-[#1C1916]">
                  Mounted Cameras
                </h2>
                <p className="text-xs text-slate-500">
                  Select a mounted unit to switch live feed
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0A6033]/10 text-[#0A6033]">
                {filteredCameras.length} Units
              </span>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[480px] pr-1">
              {filteredCameras.map((cam) => {
                const isSelected = activeCamera?.id === cam.id;
                return (
                  <button
                    key={cam.id}
                    onClick={() => handleSelectCamera(cam.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex gap-3 items-center cursor-pointer ${
                      isSelected
                        ? "bg-[#0A6033]/5 border-[#0A6033] ring-1 ring-[#0A6033]/30"
                        : "bg-slate-50/70 border-slate-200/80 hover:border-[#0A6033]/40 hover:bg-white"
                    }`}
                  >
                    <div className="relative w-24 h-16 rounded-lg overflow-hidden bg-slate-900 shrink-0 border border-slate-200">
                      <img
                        src={cam.previewImage}
                        alt={cam.name}
                        className={`w-full h-full object-cover ${
                          cam.status !== "ONLINE" ? "opacity-40 grayscale" : ""
                        }`}
                      />
                      <span
                        className={`absolute top-1 left-1 px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                          cam.status === "ONLINE"
                            ? "bg-red-600 text-white"
                            : "bg-amber-500 text-black"
                        }`}
                      >
                        {cam.status === "ONLINE" ? "LIVE" : cam.status}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-[10px] font-bold text-[#C9A84C]">
                          {cam.cameraCode}
                        </span>
                        <span className="text-[10px] text-slate-500">
                          {cam.resolution}
                        </span>
                      </div>
                      <div className="text-xs font-bold text-[#1C1916] truncate">
                        {cam.name}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {cam.propertyTitle}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 pt-0.5">
                        <span className="inline-flex items-center gap-0.5">
                          <BatteryCharging className="w-3 h-3 text-[#C9A84C]" />
                          {cam.solarBatteryPct}%
                        </span>
                        <span>•</span>
                        <span>Motion: {cam.lastMotionLabel}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Multi-Cam Quad Wall View */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredCameras.map((cam) => (
            <div key={cam.id}>
              {renderCameraViewport(cam, { compact: true })}
            </div>
          ))}
        </div>
      )}

      {/* ======================================================== */}
      {/* 4. MOTION ACTIVITY LOG & HARDWARE SECURITY INFO          */}
      {/* ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Motion & Security Events Timeline */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E8E6DF] p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="font-serif-display font-bold text-lg text-[#1C1916]">
                Motion & Perimeter Activity Log
              </h2>
              <p className="text-xs text-slate-500">
                AI-classified motion clips and automated site patrol checkpoints
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "ALL", label: "All Events" },
                  { id: "VEHICLE_ENTRY", label: "Vehicles" },
                  { id: "PERSON_DETECTED", label: "Personnel" },
                  { id: "PERIMETER_CLEAR", label: "Perimeter" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setEventFilter(tab.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    eventFilter === tab.id
                      ? "bg-[#0A6033] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredEvents.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-500">
                No recorded events match this filter.
              </div>
            ) : (
              filteredEvents.map((ev) => (
                <div
                  key={ev.id}
                  onClick={() => setSelectedEvent(ev)}
                  className="p-3.5 rounded-xl border border-slate-200/80 hover:border-[#0A6033]/40 bg-slate-50/50 hover:bg-white transition-all flex flex-col sm:flex-row sm:items-center gap-3.5 cursor-pointer"
                >
                  <div className="relative w-full sm:w-28 h-20 rounded-lg overflow-hidden bg-slate-900 shrink-0">
                    <img
                      src={ev.thumbnailUrl}
                      alt={ev.cameraName}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/75 text-white font-mono text-[10px]">
                      00:{String(ev.durationSec).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          ev.severity === "ALERT"
                            ? "bg-amber-100 text-amber-800"
                            : ev.severity === "NOTICE"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {ev.type.replace("_", " ")}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#C9A84C]">
                        {ev.cameraCode}
                      </span>
                      <span className="text-[11px] text-slate-400 ml-auto flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {ev.recordedAtLabel}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#1C1916]">
                      {ev.description}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {ev.propertyTitle} • {ev.cameraName}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Security Assurance & Hardware Card */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-2xl border border-[#E8E6DF] p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0A6033]/10 flex items-center justify-center text-[#0A6033]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif-display font-bold text-base text-[#1C1916]">
                  Stream Security & Hardware
                </h3>
                <p className="text-[11px] text-slate-500">
                  NIMI KINGS Site Monitoring Standard
                </p>
              </div>
            </div>

            <ul className="space-y-2.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0A6033] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1C1916]">End-to-End Encrypted</strong>{" "}
                  HLS & WebRTC streams scoped exclusively to the verified
                  property owner.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0A6033] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1C1916]">Solar + Dual-SIM 4G</strong>{" "}
                  off-grid continuity for undeveloped land parcels and active
                  construction plots.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0A6033] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1C1916]">30-Day Cloud Archive</strong>{" "}
                  with instant motion alerts and downloadable incident snapshots.
                </span>
              </li>
            </ul>

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 text-[11px] text-amber-900 leading-relaxed">
              <strong className="font-bold block mb-0.5 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                Live Stream Integration Notice
              </strong>
              You are viewing the interactive CCTV console preview. Once your
              property camera stream endpoint is activated by the backend
              telemetry service, live HLS/WebRTC video feeds will stream
              automatically into this viewport.
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* 5. FULLSCREEN MONITOR MODAL                              */}
      {/* ======================================================== */}
      {isFullscreenOpen && activeCamera && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-center p-4 sm:p-8">
          <div className="max-w-6xl w-full mx-auto space-y-3">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#C9A84C] bg-white/10 px-2.5 py-1 rounded">
                  {activeCamera.cameraCode}
                </span>
                <span className="font-serif-display font-bold text-base">
                  {activeCamera.name} — {activeCamera.propertyTitle}
                </span>
              </div>
              <button
                onClick={() => setIsFullscreenOpen(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderCameraViewport(activeCamera, { interactive: true })}
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 6. MOTION EVENT CLIP PREVIEW MODAL                       */}
      {/* ======================================================== */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E8E6DF] max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="p-4 bg-[#0A6033] text-white flex items-center justify-between">
              <div>
                <span className="font-mono text-[10px] font-bold text-[#C9A84C]">
                  {selectedEvent.cameraCode} • {selectedEvent.recordedAtLabel}
                </span>
                <h3 className="font-serif-display font-bold text-base">
                  {selectedEvent.cameraName}
                </h3>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-video bg-black">
              <img
                src={selectedEvent.thumbnailUrl}
                alt={selectedEvent.description}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-black/75 text-white font-mono text-[11px]">
                Clip Duration: 00:{String(selectedEvent.durationSec).padStart(2, "0")}
              </div>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-sm text-[#1C1916] font-medium">
                {selectedEvent.description}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-xs text-slate-500">
                  {selectedEvent.propertyTitle}
                </span>
                <button
                  onClick={() => {
                    triggerToast(
                      `Clip ${selectedEvent.id.toUpperCase()} queued for encrypted download.`
                    );
                    setSelectedEvent(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#0A6033] text-white hover:bg-[#147A43] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Clip</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 7. REQUEST CAMERA MOUNT MODAL                            */}
      {/* ======================================================== */}
      {isInstallModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E8E6DF] max-w-md w-full overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0A6033]/10 flex items-center justify-center text-[#0A6033]">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif-display font-bold text-base text-[#1C1916]">
                    Request CCTV Camera Mount
                  </h3>
                  <p className="text-xs text-slate-500">
                    Deploy a solar 4K camera on your acquired parcel
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsInstallModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleInstallRequestSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Property / Plot Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Guzape Hillside Plot 9"
                  value={installForm.propertyName}
                  onChange={(e) =>
                    setInstallForm({
                      ...installForm,
                      propertyName: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0A6033] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Preferred Mounting Zone
                </label>
                <select
                  value={installForm.cameraZone}
                  onChange={(e) =>
                    setInstallForm({
                      ...installForm,
                      cameraZone: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0A6033] focus:outline-none"
                >
                  <option value="Main Perimeter Gate">Main Perimeter Gate</option>
                  <option value="Construction Site Overview">
                    Construction Site Overview
                  </option>
                  <option value="Boundary Beacon / Fence Line">
                    Boundary Beacon / Fence Line
                  </option>
                  <option value="Rooftop 360° Panorama">
                    Rooftop 360° Panorama
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Additional Instructions (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Specify preferred viewing angle, lighting requirements, or access contact..."
                  value={installForm.notes}
                  onChange={(e) =>
                    setInstallForm({ ...installForm, notes: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#0A6033] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsInstallModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold bg-[#0A6033] text-white hover:bg-[#147A43] rounded-lg cursor-pointer shadow-sm"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

