"use client";

import React from "react";
import { X, Calendar, Clock, CheckCircle2, Phone, Mail, User } from "lucide-react";
import { Property } from "@/types/property";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { CustomDatePicker } from "@/components/ui/DatePicker";
import { useInspectionBooking } from "@/hooks/useInspectionBooking";

interface InspectionModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

export function InspectionModal({ property, isOpen, onClose }: InspectionModalProps) {
  const {
    form: {
      register,
      handleSubmit,
      setValue,
      formState: { errors },
    },
    isLoading,
    submittedMessage,
    selectedTimeSlot,
    selectedDate,
    onSubmit,
    resetBooking,
    timeSlotOptions,
  } = useInspectionBooking(property);

  if (!isOpen) return null;

  const handleClose = () => {
    resetBooking();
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
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {submittedMessage ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#0A6033] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-serif-display text-2xl text-[#1C1916]">
                Inspection Confirmed
              </h4>
              <p className="text-sm text-[#5A5651] max-w-md mx-auto leading-relaxed">
                {submittedMessage}
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 rounded-xl font-bold text-xs bg-[#0A6033] text-white hover:bg-[#147A43] transition-colors shadow-sm"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Property summary pill */}
              <div className="p-3 bg-[#FAF9F5] border border-[#E8E4DC] rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-[#5A5651] uppercase tracking-wider block">
                    Target Property
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#1C1916] line-clamp-1">
                    {property.title}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#0A6033] bg-emerald-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                  Score: {property.investmentScore}
                </span>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-[#1C1916] uppercase tracking-wider mb-1 font-sans">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#9B9490] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="e.g. Chukwudi Adeleke"
                    {...register("fullName")}
                    className={`w-full bg-[#FAF9F5] border rounded-xl pl-9 pr-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                      errors.fullName ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
                    }`}
                  />
                </div>
                {errors.fullName && (
                  <span className="text-[11px] text-red-500 mt-1 block font-medium">
                    {errors.fullName.message}
                  </span>
                )}
              </div>

              {/* Contact Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1C1916] uppercase tracking-wider mb-1 font-sans">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#9B9490] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="you@email.com"
                      {...register("email")}
                      className={`w-full bg-[#FAF9F5] border rounded-xl pl-9 pr-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                        errors.email ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <span className="text-[11px] text-red-500 mt-1 block font-medium">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1C1916] uppercase tracking-wider mb-1 font-sans">
                    Phone / WhatsApp
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#9B9490] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      placeholder="+234 801 234 5678"
                      {...register("phone")}
                      className={`w-full bg-[#FAF9F5] border rounded-xl pl-9 pr-3.5 py-2.5 text-xs sm:text-sm text-[#1C1916] focus:outline-none transition-colors ${
                        errors.phone ? "border-red-400" : "border-[#E8E4DC] focus:border-[#C9A84C]"
                      }`}
                    />
                  </div>
                  {errors.phone && (
                    <span className="text-[11px] text-red-500 mt-1 block font-medium">
                      {errors.phone.message}
                    </span>
                  )}
                </div>
              </div>

              {/* Schedule Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <CustomDatePicker
                    label="Preferred Date"
                    value={selectedDate}
                    onChange={(date) => setValue("preferredDate", date, { shouldValidate: true })}
                    error={errors.preferredDate?.message}
                    minDate={new Date().toISOString().split("T")[0]}
                  />
                </div>

                <div>
                  <CustomSelect
                    label="Time Window"
                    options={timeSlotOptions}
                    value={selectedTimeSlot}
                    onChange={(val) => setValue("preferredTimeSlot", val, { shouldValidate: true })}
                    error={errors.preferredTimeSlot?.message}
                  />
                </div>
              </div>

              {/* Additional notes */}
              <div>
                <label className="block text-xs font-bold text-[#1C1916] uppercase tracking-wider mb-1 font-sans">
                  Special Notes or Survey Demarcation Requests (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Please bring beacon coordinates or legal surveyor on site..."
                  {...register("notes")}
                  className="w-full bg-[#FAF9F5] border border-[#E8E4DC] focus:border-[#C9A84C] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#1C1916] focus:outline-none resize-none"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#0A6033] hover:bg-[#147A43] text-white transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-gold" />
                  <span>{isLoading ? "Scheduling Inspection..." : "Confirm Inspection Schedule"}</span>
                </button>
                <p className="text-[11px] text-[#5A5651] text-center mt-2 leading-relaxed">
                  Complimentary inspection. Nimi Kings provides assigned field officer accompaniment.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
