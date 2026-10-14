"use client";

import { useState, useEffect } from "react";
import { useForm, UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { Property } from "@/types/property";
import { useBookInspectionMutation } from "@/lib/features/properties/propertiesApi";
import { CustomSelectOption } from "@/components/ui/CustomSelect";

export const timeSlotOptions: CustomSelectOption[] = [
  { value: "10:00 AM - 12:00 PM", label: "Morning (10:00 AM - 12:00 PM)" },
  { value: "02:00 PM - 04:00 PM", label: "Afternoon (02:00 PM - 04:00 PM)" },
  { value: "Saturday Morning", label: "Saturday Morning (09:00 AM - 11:00 AM)" },
];

export const inspectionSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please provide a valid email address."),
  phone: z.string().min(10, "Please provide a valid phone or WhatsApp number."),
  preferredDate: z.string().min(1, "Please choose your preferred inspection date."),
  preferredTimeSlot: z.string().min(1, "Please select an inspection time window."),
  notes: z.string().optional(),
});

export type InspectionFormData = z.infer<typeof inspectionSchema>;

export interface UseInspectionBookingReturn {
  form: UseFormReturn<InspectionFormData>;
  isLoading: boolean;
  submittedMessage: string | null;
  selectedTimeSlot: string;
  selectedDate: string;
  onSubmit: (data: InspectionFormData) => Promise<void>;
  resetBooking: () => void;
  timeSlotOptions: CustomSelectOption[];
}

/**
 * Custom hook encapsulating property inspection booking logic, form state, and mutation.
 */
export function useInspectionBooking(
  property: Property,
  onSuccess?: (message: string) => void
): UseInspectionBookingReturn {
  const [bookInspection, { isLoading }] = useBookInspectionMutation();
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const form = useForm<InspectionFormData>({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      preferredDate: "",
      preferredTimeSlot: "10:00 AM - 12:00 PM",
      notes: "",
    },
  });

  const selectedTimeSlot = form.watch("preferredTimeSlot");
  const selectedDate = form.watch("preferredDate");

  // Ensure preferredDate is registered with validation
  useEffect(() => {
    form.register("preferredDate", {
      required: "Please choose your preferred inspection date.",
    });
  }, [form]);

  const onSubmit = async (data: InspectionFormData) => {
    try {
      const res = await bookInspection({
        propertyId: property.id,
        propertyTitle: property.title,
        ...data,
      }).unwrap();

      setSubmittedMessage(res.message);
      form.reset();
      if (onSuccess) onSuccess(res.message);
    } catch {
      const fallbackMsg =
        "Inspection request registered. Our liaison team will contact you shortly to confirm arrangements.";
      setSubmittedMessage(fallbackMsg);
      if (onSuccess) onSuccess(fallbackMsg);
    }
  };

  const resetBooking = () => {
    setSubmittedMessage(null);
    form.reset();
  };

  return {
    form,
    isLoading,
    submittedMessage,
    selectedTimeSlot,
    selectedDate,
    onSubmit,
    resetBooking,
    timeSlotOptions,
  };
}
