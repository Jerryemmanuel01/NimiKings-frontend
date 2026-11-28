export type CameraStatus = "ONLINE" | "OFFLINE" | "MAINTENANCE";

export type CameraAngleType =
  | "PERIMETER"
  | "MAIN_GATE"
  | "CONSTRUCTION_SITE"
  | "COURTYARD"
  | "ROOFTOP_PANORAMA";

export interface SurveillanceCamera {
  id: string;
  cameraCode: string;
  name: string;
  propertyId: string;
  propertyTitle: string;
  propertyCode: string;
  location: string;
  angleType: CameraAngleType;
  status: CameraStatus;
  resolution: "4K UHD" | "1080p HD";
  fps: number;
  nightVision: boolean;
  ptzCapable: boolean;
  audioEnabled: boolean;
  solarBatteryPct: number;
  signalStrengthPct: number;
  isRecording: boolean;
  uptimePct: number;
  streamProtocol: "WebRTC" | "HLS";
  /** Placeholder for live HLS/WebRTC URL once backend surveillance API is connected */
  streamUrl: string | null;
  previewImage: string;
  lastMotionLabel: string;
}

export type MotionEventType =
  | "MOTION_DETECTED"
  | "VEHICLE_ENTRY"
  | "PERSON_DETECTED"
  | "PERIMETER_CLEAR"
  | "SYSTEM_CHECK";

export interface SurveillanceMotionEvent {
  id: string;
  cameraId: string;
  cameraCode: string;
  cameraName: string;
  propertyTitle: string;
  type: MotionEventType;
  severity: "INFO" | "NOTICE" | "ALERT";
  timeAgo: string;
  recordedAtLabel: string;
  durationSec: number;
  thumbnailUrl: string;
  description: string;
}

