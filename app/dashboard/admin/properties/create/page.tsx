"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  MapPin,
  DollarSign,
  Image as ImageIcon,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Plus,
  Trash2,
  X,
  AlertCircle,
  FileText,
  ShieldCheck,
  Check,
  Sparkles,
} from "lucide-react";
import {
  useCreatePropertyMutation,
  useCreatePropertyListingMutation,
  useAddPropertyMediaMutation,
  useGetAllFeaturesQuery,
} from "@/lib/features/properties/propertiesApi";
import {
  BackendPropertyType,
  CommercialListingType,
  CommercialListingStatus,
} from "@/types/property";

const NIGERIAN_STATES = [
  "Abuja (FCT)",
  "Lagos",
  "Nasarawa",
  "Kogi",
  "Ogun",
  "Oyo",
  "Rivers",
  "Enugu",
  "Delta",
  "Kaduna",
  "Kano",
  "Plateau",
];

const POPULAR_FEATURES = [
  "Perimeter Fencing & Gatehouse",
  "Cadastral Survey Pillars Installed",
  "Registered C of O",
  "Paved Access Road",
  "24/7 Grid Power Connection",
  "Drainage Infrastructure",
  "CofO in View",
  "Governor's Consent",
  "Excision Gazette",
  "Dry Topography (Zero Fill Required)",
  "Commercial Frontage",
  "Waterfront Access",
];

export default function CreatePropertyPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Step 1: Asset Core & Location
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState<BackendPropertyType>("LAND");
  const [landSize, setLandSize] = useState<string>("1000");
  const [landSizeUnit, setLandSizeUnit] = useState<string>("sqm");
  const [bedrooms, setBedrooms] = useState<string>("");
  const [bathrooms, setBathrooms] = useState<string>("");
  const [parkingSpaces, setParkingSpaces] = useState<string>("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Karu Corridor");
  const [state, setState] = useState("Nasarawa");
  const [latitude, setLatitude] = useState<string>("");
  const [longitude, setLongitude] = useState<string>("");

  // Step 2: Pricing & Commercial Terms
  const [listingType, setListingType] = useState<CommercialListingType>("SALE");
  const [price, setPrice] = useState<string>("45000000");
  const [paymentPlanAvailable, setPaymentPlanAvailable] = useState<boolean>(true);
  const [listingStatus, setListingStatus] =
    useState<CommercialListingStatus>("PUBLISHED");

  // Step 3: Media
  const [primaryImageUrl, setPrimaryImageUrl] = useState<string>(
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
  );
  const [additionalImages, setAdditionalImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState<string>("");

  // Step 4: Amenities & Features
  const { data: dbFeatures } = useGetAllFeaturesQuery();
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "Perimeter Fencing & Gatehouse",
    "Cadastral Survey Pillars Installed",
    "Dry Topography (Zero Fill Required)",
  ]);
  const [customFeature, setCustomFeature] = useState("");

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Mutations
  const [createProperty] = useCreatePropertyMutation();
  const [createListing] = useCreatePropertyListingMutation();
  const [addMedia] = useAddPropertyMediaMutation();

  const toggleFeature = (feat: string) => {
    if (selectedFeatures.includes(feat)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== feat));
    } else {
      setSelectedFeatures([...selectedFeatures, feat]);
    }
  };

  const handleAddCustomFeature = () => {
    const trimmed = customFeature.trim();
    if (trimmed && !selectedFeatures.includes(trimmed)) {
      setSelectedFeatures([...selectedFeatures, trimmed]);
      setCustomFeature("");
    }
  };

  const handleAddImage = () => {
    const trimmed = newImageUrl.trim();
    if (trimmed && !additionalImages.includes(trimmed)) {
      setAdditionalImages([...additionalImages, trimmed]);
      setNewImageUrl("");
    }
  };

  const formatPrice = (val: string) => {
    const num = parseFloat(val);
    if (isNaN(num)) return "₦0";
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      // 1. Create Core Property Record
      const createdProperty = await createProperty({
        title: title.trim(),
        description: description.trim() || undefined,
        propertyType,
        landSize: landSize ? parseFloat(landSize) : undefined,
        landSizeUnit,
        bedrooms: bedrooms ? parseInt(bedrooms, 10) : undefined,
        bathrooms: bathrooms ? parseInt(bathrooms, 10) : undefined,
        parkingSpaces: parkingSpaces ? parseInt(parkingSpaces, 10) : undefined,
        address: address.trim(),
        city: city.trim(),
        state: state.replace(" (FCT)", "").trim(),
        country: "Nigeria",
        latitude: latitude ? parseFloat(latitude) : undefined,
        longitude: longitude ? parseFloat(longitude) : undefined,
        featureNames: selectedFeatures,
      }).unwrap();

      const propertyId = createdProperty.id;

      // 2. Attach Commercial Listing
      await createListing({
        propertyId,
        body: {
          listingType,
          price: parseFloat(price) || 0,
          currency: "NGN",
          paymentPlanAvailable,
          status: listingStatus,
        },
      }).unwrap();

      // 3. Attach Primary Media
      if (primaryImageUrl.trim()) {
        await addMedia({
          propertyId,
          body: {
            type: "IMAGE",
            url: primaryImageUrl.trim(),
            storageKey: `properties/${propertyId}/primary.jpg`,
            isPrimary: true,
            sortOrder: 0,
          },
        }).unwrap();
      }

      // 4. Attach Additional Images
      for (let i = 0; i < additionalImages.length; i++) {
        const imgUrl = additionalImages[i];
        await addMedia({
          propertyId,
          body: {
            type: "IMAGE",
            url: imgUrl,
            storageKey: `properties/${propertyId}/gallery-${i + 1}.jpg`,
            isPrimary: false,
            sortOrder: i + 1,
          },
        }).unwrap();
      }

      // Redirect to catalog
      router.push("/dashboard/admin/properties?created=true");
    } catch (err: any) {
      setErrorMessage(
        err?.data?.message ||
          "Failed to create property. Please verify your inputs and try again."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      {/* ======================================================== */}
      {/* 1. HEADER & BREADCRUMBS                                  */}
      {/* ======================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#8C8275] mb-1">
            <Link href="/dashboard/admin" className="hover:underline">
              Command Console
            </Link>
            <span>/</span>
            <Link href="/dashboard/admin/properties" className="hover:underline">
              Property Catalog
            </Link>
            <span>/</span>
            <span className="text-[#0A6033] font-semibold">Onboard Parcel</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif-display font-bold text-[#1C1916]">
            Onboard New Land Parcel / Property Asset
          </h1>
          <p className="text-xs sm:text-sm text-[#5C554B]">
            Create a verified real estate asset, specify cadastral coordinates, establish commercial pricing, and upload media.
          </p>
        </div>

        <Link
          href="/dashboard/admin/properties"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Cancel & Return</span>
        </Link>
      </div>

      {/* Error alert */}
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-xl text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button onClick={() => setErrorMessage(null)}>
            <X className="w-4 h-4 text-red-600" />
          </button>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. STEP INDICATOR BAR                                    */}
      {/* ======================================================== */}
      <div className="bg-white rounded-xl border border-[#E2D9CC] p-4 shadow-sm">
        <div className="grid grid-cols-4 gap-2">
          {[
            { step: 1, label: "Asset & Location", icon: Building2 },
            { step: 2, label: "Pricing & Terms", icon: DollarSign },
            { step: 3, label: "Media & Survey", icon: ImageIcon },
            { step: 4, label: "Review & Publish", icon: CheckCircle2 },
          ].map((item) => (
            <button
              key={item.step}
              onClick={() => {
                // allow navigating back or to current
                if (item.step < currentStep) setCurrentStep(item.step);
              }}
              className={`flex items-center gap-2 p-2 rounded-lg text-left transition ${
                currentStep === item.step
                  ? "bg-[#0A6033] text-white shadow-sm"
                  : currentStep > item.step
                  ? "bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                  : "bg-gray-50 text-gray-400 cursor-not-allowed"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  currentStep === item.step
                    ? "bg-[#C9A84C] text-[#1C1916]"
                    : currentStep > item.step
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {currentStep > item.step ? <Check className="w-3.5 h-3.5" /> : item.step}
              </div>
              <span className="text-[11px] font-bold truncate hidden sm:inline">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. STEP CONTENT FORMS                                    */}
      {/* ======================================================== */}
      <div className="bg-white rounded-2xl border border-[#E2D9CC] p-6 sm:p-8 shadow-sm space-y-6">
        {/* STEP 1: ASSET & LOCATION */}
        {currentStep === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="pb-3 border-b border-[#E2D9CC]">
              <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                Step 1: Core Asset Specification & Location
              </h2>
              <p className="text-xs text-[#8C8275]">
                Identify the physical parcel type, boundary dimensions, and cadastral address.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {/* Title */}
              <div className="sm:col-span-2">
                <label className="block text-[#1C1916] font-bold mb-1">
                  Parcel / Property Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Karu Urban Residential Corridor - Phase 2 Plot 44"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Asset Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as BackendPropertyType)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E2D9CC] text-xs bg-white text-[#1C1916] focus:outline-none focus:border-[#0A6033]"
                >
                  <option value="LAND">Land Parcel / Acreage</option>
                  <option value="HOUSE">Residential House / Villa</option>
                  <option value="APARTMENT">Apartment / Terrace</option>
                  <option value="ESTATE">Gated Estate Scheme</option>
                  <option value="COMMERCIAL">Commercial Corridor</option>
                  <option value="FARM">Agricultural Land</option>
                  <option value="INDUSTRIAL">Industrial Zone</option>
                  <option value="OFFICE">Office Complex</option>
                  <option value="WAREHOUSE">Warehouse Logistics</option>
                </select>
              </div>

              {/* Land Size & Unit */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#1C1916] font-bold mb-1">
                    Land Size <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    placeholder="1000"
                    value={landSize}
                    onChange={(e) => setLandSize(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                  />
                </div>
                <div>
                  <label className="block text-[#1C1916] font-bold mb-1">Unit</label>
                  <select
                    value={landSizeUnit}
                    onChange={(e) => setLandSizeUnit(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#E2D9CC] text-xs bg-white text-[#1C1916] focus:outline-none focus:border-[#0A6033]"
                  >
                    <option value="sqm">SQM</option>
                    <option value="plots">Plots</option>
                    <option value="hectares">Hectares</option>
                    <option value="acres">Acres</option>
                  </select>
                </div>
              </div>

              {/* Residential Options if residential */}
              {(propertyType === "HOUSE" || propertyType === "APARTMENT" || propertyType === "ESTATE") && (
                <div className="sm:col-span-2 grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E2D9CC]">
                  <div>
                    <label className="block text-[#1C1916] font-bold mb-1">Bedrooms</label>
                    <input
                      type="number"
                      min="0"
                      value={bedrooms}
                      onChange={(e) => setBedrooms(e.target.value)}
                      placeholder="e.g. 4"
                      className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1C1916] font-bold mb-1">Bathrooms</label>
                    <input
                      type="number"
                      min="0"
                      value={bathrooms}
                      onChange={(e) => setBathrooms(e.target.value)}
                      placeholder="e.g. 5"
                      className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1C1916] font-bold mb-1">Parking</label>
                    <input
                      type="number"
                      min="0"
                      value={parkingSpaces}
                      onChange={(e) => setParkingSpaces(e.target.value)}
                      placeholder="e.g. 3"
                      className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs"
                    />
                  </div>
                </div>
              )}

              {/* Address */}
              <div className="sm:col-span-2">
                <label className="block text-[#1C1916] font-bold mb-1">
                  Street / Cadastral Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Plot 44, Karu Hilltop Axis, Nasarawa Border Corridor"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              {/* City & State */}
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  City / Local Corridor <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Karu / Lekki / Guzape"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  State Location <span className="text-red-500">*</span>
                </label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E2D9CC] text-xs bg-white text-[#1C1916] focus:outline-none focus:border-[#0A6033]"
                >
                  {NIGERIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* GPS Coordinates */}
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  GPS Latitude (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 9.0432"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs"
                />
              </div>

              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  GPS Longitude (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 7.5021"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E2D9CC] text-xs"
                />
              </div>

              {/* Description */}
              <div className="sm:col-span-2">
                <label className="block text-[#1C1916] font-bold mb-1">
                  Investment Summary & Terrain Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe the topographical grade, accessibility from major expressways, boundary markers, soil stability, and nearby developments..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2D9CC] flex justify-end">
              <button
                type="button"
                disabled={!title.trim() || !address.trim() || !city.trim()}
                onClick={() => setCurrentStep(2)}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md disabled:opacity-40 flex items-center gap-2"
              >
                <span>Continue to Pricing & Terms</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PRICING & COMMERCIAL TERMS */}
        {currentStep === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="pb-3 border-b border-[#E2D9CC]">
              <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                Step 2: Valuation, Pricing & Commercial Terms
              </h2>
              <p className="text-xs text-[#8C8275]">
                Configure commercial terms, installment options, and platform publishing status.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {/* Transaction Type */}
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Transaction Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={listingType}
                  onChange={(e) => setListingType(e.target.value as CommercialListingType)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E2D9CC] text-xs bg-white text-[#1C1916] focus:outline-none focus:border-[#0A6033]"
                >
                  <option value="SALE">Outright Sale</option>
                  <option value="RENT">Lease / Rental</option>
                  <option value="LEASE">Long-Term Ground Lease</option>
                  <option value="INVESTMENT">Joint Venture / Off-Plan Investment</option>
                </select>
              </div>

              {/* Price */}
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Listing Valuation (NGN) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-bold text-[#8C8275]">
                    ₦
                  </span>
                  <input
                    type="number"
                    min="1"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full pl-8 pr-4 py-2.5 rounded-lg border border-[#E2D9CC] text-xs font-mono font-bold focus:outline-none focus:border-[#0A6033]"
                  />
                </div>
                <p className="text-[11px] text-[#0A6033] font-bold mt-1">
                  Preview: {formatPrice(price)}
                </p>
              </div>

              {/* Installment Plan Toggle */}
              <div className="sm:col-span-2 p-4 rounded-xl bg-[#FAF8F5] border border-[#E2D9CC] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-[#1C1916] text-xs">
                    Milestone Installment Payment Plan
                  </h4>
                  <p className="text-[11px] text-[#5C554B]">
                    Allow pre-approved buyers to pay across 3 - 12 month milestone tranches into escrow.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={paymentPlanAvailable}
                  onChange={(e) => setPaymentPlanAvailable(e.target.checked)}
                  className="w-5 h-5 text-[#0A6033] rounded border-[#E2D9CC] focus:ring-[#0A6033]"
                />
              </div>

              {/* Initial Listing Status */}
              <div className="sm:col-span-2">
                <label className="block text-[#1C1916] font-bold mb-1">
                  Initial Publication Status
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setListingStatus("PUBLISHED")}
                    className={`p-3.5 rounded-xl border text-left transition ${
                      listingStatus === "PUBLISHED"
                        ? "border-[#0A6033] bg-[#0A6033]/5 ring-1 ring-[#0A6033]"
                        : "border-[#E2D9CC] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <span className="font-bold text-xs text-[#0A6033] block">
                      Published & Live
                    </span>
                    <span className="text-[11px] text-[#8C8275]">
                      Immediately visible on the public catalog and broker search.
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setListingStatus("DRAFT")}
                    className={`p-3.5 rounded-xl border text-left transition ${
                      listingStatus === "DRAFT"
                        ? "border-[#C9A84C] bg-[#C9A84C]/5 ring-1 ring-[#C9A84C]"
                        : "border-[#E2D9CC] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <span className="font-bold text-xs text-[#8A6F27] block">
                      Internal Draft
                    </span>
                    <span className="text-[11px] text-[#8C8275]">
                      Saved for cadastral compliance review before making live.
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2D9CC] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={!price || parseFloat(price) <= 0}
                onClick={() => setCurrentStep(3)}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md disabled:opacity-40 flex items-center gap-2"
              >
                <span>Continue to Media & Amenities</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: MEDIA & FEATURES */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="pb-3 border-b border-[#E2D9CC]">
              <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                Step 3: Survey Imagery & Site Amenities
              </h2>
              <p className="text-xs text-[#8C8275]">
                Provide primary photos, survey plan scans, and select infrastructure highlights.
              </p>
            </div>

            {/* Primary Image URL */}
            <div className="space-y-2 text-xs">
              <label className="block text-[#1C1916] font-bold">
                Primary Showcase Photo / Render URL <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                required
                placeholder="https://..."
                value={primaryImageUrl}
                onChange={(e) => setPrimaryImageUrl(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
              />
              <p className="text-[11px] text-[#8C8275]">
                Used as the primary banner on the website and corridor listings table.
              </p>
            </div>

            {/* Additional Images */}
            <div className="space-y-2 text-xs">
              <label className="block text-[#1C1916] font-bold">
                Gallery Images & Survey Plan Scans
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="url"
                  placeholder="Paste additional image or survey render URL..."
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="flex-1 px-3.5 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
                <button
                  type="button"
                  onClick={handleAddImage}
                  className="px-4 py-2 rounded-lg bg-[#FAF8F5] border border-[#E2D9CC] font-bold hover:bg-[#E2D9CC]/50 transition"
                >
                  + Add URL
                </button>
              </div>

              {additionalImages.length > 0 && (
                <div className="space-y-1.5 pt-2">
                  {additionalImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-2 rounded-lg bg-[#FAF8F5] border border-[#E2D9CC] text-[11px]"
                    >
                      <span className="truncate max-w-md font-mono">{img}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setAdditionalImages(additionalImages.filter((_, i) => i !== idx))
                        }
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Amenities & Features */}
            <div className="space-y-3 text-xs pt-4 border-t border-[#E2D9CC]">
              <div>
                <h4 className="font-bold text-[#1C1916]">
                  Infrastructure Highlights & Site Features
                </h4>
                <p className="text-[11px] text-[#8C8275]">
                  Select all that apply to highlight on the customer portal.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {POPULAR_FEATURES.map((feat) => {
                  const isSelected = selectedFeatures.includes(feat);
                  return (
                    <button
                      key={feat}
                      type="button"
                      onClick={() => toggleFeature(feat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                        isSelected
                          ? "bg-[#0A6033] text-white shadow-sm"
                          : "bg-[#FAF8F5] text-[#5C554B] border border-[#E2D9CC] hover:border-[#0A6033]"
                      }`}
                    >
                      {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{feat}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Feature Add */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="text"
                  placeholder="Add custom feature (e.g. Registered C of O with Survey Number)..."
                  value={customFeature}
                  onChange={(e) => setCustomFeature(e.target.value)}
                  className="flex-1 px-3 py-1.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
                <button
                  type="button"
                  onClick={handleAddCustomFeature}
                  className="px-4 py-1.5 rounded-lg bg-[#FAF8F5] border border-[#E2D9CC] font-bold text-xs"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2D9CC] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(4)}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-md flex items-center gap-2"
              >
                <span>Review & Publish Asset</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: REVIEW & PUBLISH */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="pb-3 border-b border-[#E2D9CC]">
              <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                Step 4: Review Asset Dossier & Submit
              </h2>
              <p className="text-xs text-[#8C8275]">
                Review the consolidated parcel specifications before committing to the institutional database.
              </p>
            </div>

            {/* Asset Preview Dossier */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-2xl bg-[#FAF8F5] border border-[#E2D9CC] text-xs">
              <div className="space-y-3">
                <span className="text-[10px] font-mono font-bold text-[#0A6033] uppercase">
                  Dossier Preview
                </span>
                <h3 className="font-serif-display font-bold text-base text-[#1C1916]">
                  {title}
                </h3>
                <p className="text-[#5C554B] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>{address}, {city}, {state}</span>
                </p>
                <div className="space-y-1 pt-2 border-t border-[#E2D9CC]/60">
                  <p>
                    <span className="font-bold text-[#1C1916]">Type:</span> {propertyType}
                  </p>
                  <p>
                    <span className="font-bold text-[#1C1916]">Land Size:</span> {landSize}{" "}
                    {landSizeUnit}
                  </p>
                  {description && (
                    <p className="text-[11px] text-[#5C554B] italic line-clamp-3">
                      &ldquo;{description}&rdquo;
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-white border border-[#E2D9CC] space-y-2">
                  <span className="text-[10px] uppercase font-bold text-[#8C8275]">
                    Commercial Valuation
                  </span>
                  <p className="text-2xl font-serif-display font-bold text-[#0A6033]">
                    {formatPrice(price)}
                  </p>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 font-bold">
                      {listingType}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold">
                      {listingStatus}
                    </span>
                    {paymentPlanAvailable && (
                      <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 font-bold">
                        Installment Plan Available
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-[#8C8275] block mb-1">
                    Features & Amenities ({selectedFeatures.length})
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {selectedFeatures.map((f) => (
                      <span
                        key={f}
                        className="text-[10px] px-2 py-0.5 rounded bg-white border border-[#E2D9CC] font-semibold text-[#5C554B]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2D9CC] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleFinalSubmit}
                className="px-8 py-3 rounded-xl text-xs font-bold bg-[#0A6033] text-white hover:bg-[#074726] transition shadow-lg disabled:opacity-50 flex items-center gap-2"
              >
                {isSubmitting ? (
                  <span>Commiting Asset to Database...</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#C9A84C]" />
                    <span>Publish Asset to Platform</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
