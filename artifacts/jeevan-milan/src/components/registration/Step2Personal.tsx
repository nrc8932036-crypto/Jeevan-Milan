import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ArrowRight, Loader2, Save } from "lucide-react";
import { useEffect } from "react";

const HEIGHTS = Array.from({ length: 25 }, (_, i) => {
  const totalInches = 54 + i;
  const ft = Math.floor(totalInches / 12);
  const inch = totalInches % 12;
  return { value: `${ft}'${inch}"`, label: `${ft} ft ${inch} in` };
});

const MARITAL_STATUSES = [
  "Never Married", "Divorced", "Widowed", "Separated",
];

const MOTHER_TONGUES = [
  "Hindi", "Bengali", "Telugu", "Marathi", "Tamil", "Urdu", "Gujarati",
  "Kannada", "Odia", "Punjabi", "Malayalam", "Assamese", "Maithili",
  "Santali", "Kashmiri", "Nepali", "Sindhi", "Konkani", "Other",
];

const step2Schema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((dob) => {
      const age = new Date().getFullYear() - new Date(dob).getFullYear();
      return age >= 18 && age <= 70;
    }, "Age must be between 18 and 70"),
  height: z.string().min(1, "Height is required"),
  weight: z.string().min(1, "Weight is required"),
  maritalStatus: z.string().min(1, "Marital status is required"),
  motherTongue: z.string().min(1, "Mother tongue is required"),
});

export type Step2Data = z.infer<typeof step2Schema>;

interface Step2PersonalProps {
  defaultValues?: Partial<Step2Data>;
  onNext: (data: Step2Data) => void;
  onPrev: () => void;
  onSaveDraft: (data: Partial<Step2Data>) => void;
  isLoading?: boolean;
}

function calcAge(dob: string): number | null {
  if (!dob) return null;
  const today = new Date();
  const birth = new Date(dob);
  const age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) return age - 1;
  return age;
}

export function Step2Personal({ defaultValues, onNext, onPrev, onSaveDraft, isLoading }: Step2PersonalProps) {
  const form = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      firstName: defaultValues?.firstName ?? "",
      lastName: defaultValues?.lastName ?? "",
      dateOfBirth: defaultValues?.dateOfBirth ?? "",
      height: defaultValues?.height ?? "",
      weight: defaultValues?.weight ?? "",
      maritalStatus: defaultValues?.maritalStatus ?? "",
      motherTongue: defaultValues?.motherTongue ?? "",
    },
  });

  const dateOfBirth = form.watch("dateOfBirth");
  const age = calcAge(dateOfBirth);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onNext)} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Name <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Input placeholder="Priya" {...field} className="h-11" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Last Name <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Input placeholder="Sharma" {...field} className="h-11" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="dateOfBirth"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date of Birth <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Input type="date" {...field} className="h-11" max={new Date().toISOString().split("T")[0]} />
                </FormControl>
                {age !== null && (
                  <p className="text-xs text-muted-foreground">Age: {age} years</p>
                )}
                <FormMessage />
              </FormItem>
            )}
          />
          <div>
            <label className="text-sm font-medium">Age (Auto-calculated)</label>
            <div className="mt-2 h-11 px-3 flex items-center rounded-md border border-border bg-muted/50 text-sm text-muted-foreground">
              {age !== null ? `${age} Years` : "Select date of birth"}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="height"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Height <span className="text-destructive">*</span></FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select height" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {HEIGHTS.map((h) => (
                      <SelectItem key={h.value} value={h.value}>{h.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="weight"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Weight (kg) <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="65"
                    min={35}
                    max={200}
                    {...field}
                    className="h-11"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="maritalStatus"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Marital Status <span className="text-destructive">*</span></FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {MARITAL_STATUSES.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="motherTongue"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mother Tongue <span className="text-destructive">*</span></FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select language" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {MOTHER_TONGUES.map((l) => (
                      <SelectItem key={l} value={l}>{l}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="button" variant="outline" className="h-11 px-6" onClick={onPrev}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="h-11 px-4 text-muted-foreground"
            onClick={() => onSaveDraft(form.getValues())}
          >
            <Save className="mr-2 h-4 w-4" /> Save Draft
          </Button>
          <Button type="submit" className="h-11 flex-1" disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </form>
    </Form>
  );
}
