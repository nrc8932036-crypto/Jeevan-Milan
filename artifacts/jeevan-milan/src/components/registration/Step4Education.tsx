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

const EDUCATIONS = [
  "High School", "Diploma", "Bachelor's Degree", "Master's Degree",
  "M.B.A.", "M.D. / Doctor", "Ph.D.", "Post Doctorate", "Other",
];

const OCCUPATIONS = [
  "Software Engineer / IT", "Doctor / Medical", "Engineer", "Teacher / Professor",
  "Lawyer / Legal", "Chartered Accountant", "Business / Entrepreneur",
  "Government Employee", "Banker / Finance", "Artist / Creative",
  "Not Working", "Other",
];

const ANNUAL_INCOMES = [
  "Below ₹1 Lakh", "₹1–3 Lakhs", "₹3–5 Lakhs", "₹5–10 Lakhs",
  "₹10–15 Lakhs", "₹15–25 Lakhs", "₹25–50 Lakhs", "₹50 Lakhs – 1 Crore",
  "Above ₹1 Crore", "Prefer not to say",
];

const step4Schema = z.object({
  education: z.string().min(1, "Highest education is required"),
  collegeName: z.string().min(2, "College / University name is required"),
  occupation: z.string().min(1, "Occupation is required"),
  companyName: z.string().min(2, "Company / Organisation name is required"),
  annualIncome: z.string().min(1, "Annual income is required"),
});

export type Step4Data = z.infer<typeof step4Schema>;

interface Step4EducationProps {
  defaultValues?: Partial<Step4Data>;
  onNext: (data: Step4Data) => void;
  onPrev: () => void;
  onSaveDraft: (data: Partial<Step4Data>) => void;
  isLoading?: boolean;
}

export function Step4Education({ defaultValues, onNext, onPrev, onSaveDraft, isLoading }: Step4EducationProps) {
  const form = useForm<Step4Data>({
    resolver: zodResolver(step4Schema),
    defaultValues: {
      education: defaultValues?.education ?? "",
      collegeName: defaultValues?.collegeName ?? "",
      occupation: defaultValues?.occupation ?? "",
      companyName: defaultValues?.companyName ?? "",
      annualIncome: defaultValues?.annualIncome ?? "",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onNext)} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="education"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Highest Education <span className="text-destructive">*</span></FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select qualification" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {EDUCATIONS.map((e) => (
                      <SelectItem key={e} value={e}>{e}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="collegeName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>College / University <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Input placeholder="IIT Delhi, DU, etc." {...field} className="h-11" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="occupation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Occupation <span className="text-destructive">*</span></FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select occupation" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {OCCUPATIONS.map((o) => (
                      <SelectItem key={o} value={o}>{o}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="companyName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company / Organisation <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Input placeholder="Infosys, AIIMS, Self-employed…" {...field} className="h-11" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="annualIncome"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Annual Income <span className="text-destructive">*</span></FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select income range" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {ANNUAL_INCOMES.map((i) => (
                    <SelectItem key={i} value={i}>{i}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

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
