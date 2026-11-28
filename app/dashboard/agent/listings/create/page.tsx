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
  Check,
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

export default function AgentCreatePropertyPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Step 1: Asset Core & Location
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [propertyType, setPropertyType] = useState<BackendPropertyType>("LAND");
  const [landSize, setLandSize] = useState<string>("1000");
  const [landSizeUnit, setLandSizeUnit] = useState<string>("sqm");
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
    useState<CommercialListingStatus>("DRAFT");

  // Step 3: Media
  const [primaryImageUrl, setPrimaryImageUrl] = useState<string>(
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80"
  );
  const [additionalImages, setAdditionalImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState<string>("");

  // Step 4: Amenities & Features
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
      const createdProperty = await createProperty({
        title: title.trim(),
        description: description.trim() || undefined,
        propertyType,
        landSize: landSize ? parseFloat(landSize) : undefined,
        landSizeUnit,
        address: address.trim(),
        city: city.trim(),
        state: state.replace(" (FCT)", "").trim(),
        country: "Nigeria",
        latitude: latitude ? parseFloat(latitude) : undefined,
        longitude: longitude ? parseFloat(longitude) : undefined,
        featureNames: selectedFeatures,
      }).unwrap();

      const propertyId = createdProperty.id;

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

      router.push("/dashboard/agent/listings?created=true");
    } catch (err: any) {
      setErrorMessage(
        err?.data?.message ||
          "Failed to onboard land parcel. Please verify your inputs and try again."
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#8C8275] mb-1">
            <Link href="/dashboard/agent" className="hover:underline">
              Broker Console
            </Link>
            <span>/</span>
            <Link href="/dashboard/agent/listings" className="hover:underline">
              Inventory Desk
            </Link>
            <span>/</span>
            <span className="text-[#0A6033] font-semibold">List Parcel</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif-display font-bold text-[#1C1916]">
            List New Land Parcel
          </h1>
          <p className="text-xs sm:text-sm text-[#5C554B]">
            Onboard an authenticated land parcel, specify cadastral boundaries, establish price, and submit for compliance.
          </p>
        </div>

        <Link
          href="/dashboard/agent/listings"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-[#FAF8F5] border border-[#E2D9CC] text-[#1C1916] hover:bg-[#E2D9CC]/50 transition self-start sm:self-auto"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Cancel & Return</span>
        </Link>
      </div>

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

      {/* STEP INDICATOR */}
      <div className="bg-white rounded-xl border border-[#E2D9CC] p-4 shadow-sm">
        <div className="grid grid-cols-4 gap-2">
          {[
            { step: 1, label: "Asset & Location", icon: Building2 },
            { step: 2, label: "Pricing & Terms", icon: DollarSign },
            { step: 3, label: "Media & Survey", icon: ImageIcon },
            { step: 4, label: "Review & Submit", icon: CheckCircle2 },
          ].map((item) => (
            <button
              key={item.step}
              onClick={() => {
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

      {/* STEP CONTENT */}
      <div className="bg-white rounded-2xl border border-[#E2D9CC] p-6 sm:p-8 shadow-sm space-y-6">
        {currentStep === 1 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="pb-3 border-b border-[#E2D9CC]">
              <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                Step 1: Land Parcel Specification & Location
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block text-[#1C1916] font-bold mb-1">
                  Parcel Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Epe Prime Commercial Axis - 1,200 sqm Waterfront Parcel"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              <div>
                <label className="block text-[#1C1916] font-bold mb-1">Asset Category</label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as BackendPropertyType)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E2D9CC] text-xs bg-white text-[#1C1916] focus:outline-none focus:border-[#0A6033]"
                >
                  <option value="LAND">Land Parcel / Acreage</option>
                  <option value="COMMERCIAL">Commercial Logistics Plot</option>
                  <option value="FARM">Agricultural Farm Land</option>
                  <option value="HOUSE">Residential Plot / House</option>
                  <option value="ESTATE">Gated Estate Scheme</option>
                  <option value="INDUSTRIAL">Industrial Zone</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[#1C1916] font-bold mb-1">Land Size</label>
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
                  </select>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[#1C1916] font-bold mb-1">
                  Cadastral Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lekki-Epe Expressway Corridor, Epe Waterfront Axis"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  City / Local Axis <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Epe / Lekki / Karu"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
                />
              </div>

              <div>
                <label className="block text-[#1C1916] font-bold mb-1">State Location</label>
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

              <div className="sm:col-span-2">
                <label className="block text-[#1C1916] font-bold mb-1">Description</label>
                <textarea
                  rows={4}
                  placeholder="Describe soil topography, boundary pillars, road access, and investor appeal..."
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
                <span>Continue to Valuation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-5 animate-fadeIn">
            <div className="pb-3 border-b border-[#E2D9CC]">
              <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                Step 2: Valuation & Listing Terms
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-[#1C1916] font-bold mb-1">Transaction Type</label>
                <select
                  value={listingType}
                  onChange={(e) => setListingType(e.target.value as CommercialListingType)}
                  className="w-full px-3 py-2.5 rounded-lg border border-[#E2D9CC] text-xs bg-white text-[#1C1916] focus:outline-none focus:border-[#0A6033]"
                >
                  <option value="SALE">Outright Sale</option>
                  <option value="RENT">Lease / Rental</option>
                  <option value="LEASE">Long-Term Ground Lease</option>
                </select>
              </div>

              <div>
                <label className="block text-[#1C1916] font-bold mb-1">
                  Valuation (NGN) <span className="text-red-500">*</span>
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

              <div className="sm:col-span-2 p-4 rounded-xl bg-[#FAF8F5] border border-[#E2D9CC] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-[#1C1916] text-xs">
                    Milestone Installment Payment Plan
                  </h4>
                  <p className="text-[11px] text-[#5C554B]">
                    Allow buyers to structure payments over 3 - 6 month tranches.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={paymentPlanAvailable}
                  onChange={(e) => setPaymentPlanAvailable(e.target.checked)}
                  className="w-5 h-5 text-[#0A6033] rounded border-[#E2D9CC] focus:ring-[#0A6033]"
                />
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
                <span>Continue to Media</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="pb-3 border-b border-[#E2D9CC]">
              <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                Step 3: Survey Imagery & Features
              </h2>
            </div>

            <div className="space-y-2 text-xs">
              <label className="block text-[#1C1916] font-bold">
                Primary Photo / Survey Render URL <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                required
                value={primaryImageUrl}
                onChange={(e) => setPrimaryImageUrl(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-[#E2D9CC] text-xs focus:outline-none focus:border-[#0A6033]"
              />
            </div>

            <div className="space-y-3 text-xs pt-4 border-t border-[#E2D9CC]">
              <h4 className="font-bold text-[#1C1916]">Parcel Amenities</h4>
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
                <span>Review & Submit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="pb-3 border-b border-[#E2D9CC]">
              <h2 className="text-lg font-serif-display font-bold text-[#1C1916]">
                Step 4: Review & Onboard Parcel
              </h2>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E2D9CC] space-y-3 text-xs">
              <h3 className="font-serif-display font-bold text-base text-[#1C1916]">
                {title}
              </h3>
              <p className="text-[#5C554B] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
                <span>{address}, {city}, {state}</span>
              </p>
              <div className="pt-2 border-t border-[#E2D9CC]/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#8C8275] uppercase">Valuation</span>
                  <p className="text-xl font-serif-display font-bold text-[#0A6033]">
                    {formatPrice(price)}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-[#8C8275] uppercase">Size</span>
                  <p className="font-bold text-[#1C1916]">{landSize} {landSizeUnit}</p>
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
                {isSubmitting ? "Onboarding Parcel..." : "Commit Parcel to Catalog"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
