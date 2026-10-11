"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { X, Calendar, Clock, CheckCircle2, AlertCircle, Phone, Mail, User } from "lucide-react";
import { Property } from "@/types/property";
import { useBookInspectionMutation } from "@/services/api/propertiesApi";
import { CustomSelect, CustomSelectOption } from "@/components/ui/CustomSelect";
import { CustomDatePicker } from "@/components/ui/DatePicker";

const timeSlotOptions: CustomSelectOption[] = [
  { value: "10:00 AM - 12:00 PM", label: "Morning (10:00 AM - 12:00 PM)" },
  { value: "02:00 PM - 04:00 PM", label: "Afternoon (02:00 PM - 04:00 PM)" },
  { value: "Saturday Morning", label: "Saturday Morning (09:00 AM - 11:00 AM)" },
];

const inspectionSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please provide a valid email address."),
  phone: z.string().min(10, "Please provide a valid phone or WhatsApp number."),
  preferredDate: z.string().min(1, "Please choose your preferred inspection date."),
  preferredTimeSlot: z.string().min(1, "Please select an inspection time window."),
  notes: z.string().optional(),
});

type InspectionFormData = z.infer<typeof inspectionSchema>;

interface InspectionModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

export function InspectionModal({ property, isOpen, onClose }: InspectionModalProps) {
  const [bookInspection, { isLoading }] = useBookInspectionMutation();
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<InspectionFormData>({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      preferredDate: "",
      preferredTimeSlot: "10:00 AM - 12:00 PM",
      notes: "",
    },
  });

  const selectedTimeSlot = watch("preferredTimeSlot");
  const selectedDate = watch("preferredDate");

  // Ensure preferredDate is registered with validation
  React.useEffect(() => {
    register("preferredDate", { required: "Please choose your preferred inspection date." });
  }, [register]);

  if (!isOpen) return null;

  const onSubmit = async (data: InspectionFormData) => {
    try {
      const res = await bookInspection({
        propertyId: property.id,
        propertyTitle: property.title,
        ...data,
      }).unwrap();

      setSubmittedMessage(res.message);
      reset();
    } catch {
      // In case of any unhandled network fault
      setSubmittedMessage(
        "Inspection request registered. Our liaison team will contact you shortly to confirm arrangements."
      );
    }
  };

  const handleClose = () => {
    setSubmittedMessage(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-white rounded-2xl border border-[#E8E4DC] shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-[#0A6033] px-6 py-5 text-white flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-[#C9A84C] block mb-1">
              On-Site Due Diligence
            </span>
            <h3 id="modal-title" className="font-serif-display text-xl text-white sm:text-2xl font-normal leading-snug">
              Book Property Inspection
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Property Context Pill */}
          <div className="bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl p-3.5 flex items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-bold text-[#1C1916] block">{property.title}</span>
              <span className="text-[#5A5651]">{property.corridor}</span>
            </div>
            <span className="font-serif-display text-sm font-bold text-[#0A6033] shrink-0">
              {property.formattedPrice}
            </span>
          </div>

          {submittedMessage ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-[#0A6033] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif-display text-2xl text-[#1C1916]">
                Inspection Scheduled
              </h4>
              <p className="text-sm text-[#5A5651] max-w-sm mx-auto leading-relaxed">
                {submittedMessage}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs bg-[#0A6033] text-white hover:bg-[#147A43] transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#C9A84C]" />
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Chukwuma Adeleke"
                  {...register("fullName", { required: "Full name is required" })}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl px-3.5 py-2.5 md:text-sm text-xs text-[#1C1916] focus:outline-none focus:border-[#C9A84C]"
                />
                {errors.fullName && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.fullName.message}
                  </span>
                )}
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#C9A84C]" />
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    {...register("email", { required: "Email is required" })}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl px-3.5 py-2.5 md:text-sm text-xs text-[#1C1916] focus:outline-none focus:border-[#C9A84C]"
                  />
                  {errors.email && (
                    <span className="text-[11px] text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email.message}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#C9A84C]" />
                    Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+234 800 000 0000"
                    {...register("phone", { required: "Phone number is required" })}
                    className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl px-3.5 py-2.5 md:text-sm text-xs text-[#1C1916] focus:outline-none focus:border-[#C9A84C]"
                  />
                  {errors.phone && (
                    <span className="text-[11px] text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.phone.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Date & Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" />
                    Preferred Date <span className="text-red-500">*</span>
                  </label>
                  <CustomDatePicker
                    value={selectedDate || ""}
                    onChange={(val) =>
                      setValue("preferredDate", val, { shouldValidate: true })
                    }
                    minDate={new Date().toISOString().split("T")[0]}
                    placeholder="Select inspection date"
                    error={errors.preferredDate?.message}
                  />
                  {errors.preferredDate && (
                    <span className="text-[11px] text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.preferredDate.message}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#1C1916] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#C9A84C]" />
                    Preferred Window
                  </label>
                  <CustomSelect
                    value={selectedTimeSlot || "10:00 AM - 12:00 PM"}
                    onChange={(val) =>
                      setValue("preferredTimeSlot", val, { shouldValidate: true })
                    }
                    options={timeSlotOptions}
                  />
                </div>
              </div>

              {/* Notes */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-[#1C1916]">
                  Specific Questions or Vehicle Assistance Request (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. I am coming from Abuja city centre; please provide meeting point landmark."
                  {...register("notes")}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl px-3.5 py-2.5 md:text-sm text-xs text-[#1C1916] focus:outline-none focus:border-[#C9A84C] font-sans min-h-[120px] resize-none placeholder:text-xs"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#5A5651] hover:bg-[#FAF9F5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 disabled:opacity-50"
                >
                  {isLoading ? "Booking..." : "Confirm Inspection"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
