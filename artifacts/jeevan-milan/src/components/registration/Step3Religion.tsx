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

const RELIGIONS = [
  "Hindu", "Muslim", "Christian", "Sikh", "Jain", "Buddhist",
  "Jewish", "Parsi", "Bahai", "Other",
];

const CASTES: Record<string, string[]> = {
  Hindu: ["Brahmin", "Kshatriya", "Vaishya", "Shudra", "Scheduled Caste", "Scheduled Tribe", "OBC", "Other"],
  Muslim: ["Sunni", "Shia", "Ahmadiyya", "Other"],
  Christian: ["Catholic", "Protestant", "Orthodox", "Other"],
  Sikh: ["Jat", "Khatri", "Arora", "Ramgarhia", "Other"],
  Jain: ["Digambar", "Shwetambar", "Other"],
  Buddhist: ["Mahayana", "Theravada", "Vajrayana", "Other"],
};

const step3Schema = z.object({
  religion: z.string().min(1, "Religion is required"),
  caste: z.string().min(1, "Caste is required"),
  subCaste: z.string().optional().default(""),
  gotra: z.string().optional().default(""),
});

export type Step3Data = z.infer<typeof step3Schema>;

interface Step3ReligionProps {
  defaultValues?: Partial<Step3Data>;
  onNext: (data: Step3Data) => void;
  onPrev: () => void;
  onSaveDraft: (data: Partial<Step3Data>) => void;
  isLoading?: boolean;
}

export function Step3Religion({ defaultValues, onNext, onPrev, onSaveDraft, isLoading }: Step3ReligionProps) {
  const form = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      religion: defaultValues?.religion ?? "",
      caste: defaultValues?.caste ?? "",
      subCaste: defaultValues?.subCaste ?? "",
      gotra: defaultValues?.gotra ?? "",
    },
  });

  const selectedReligion = form.watch("religion");
  const casteOptions = CASTES[selectedReligion] ?? ["Other"];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onNext)} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="religion"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Religion <span className="text-destructive">*</span></FormLabel>
                <Select
                  onValueChange={(val) => {
                    field.onChange(val);
                    form.setValue("caste", "");
                  }}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select religion" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {RELIGIONS.map((r) => (
                      <SelectItem key={r} value={r}>{r}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="caste"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Caste <span className="text-destructive">*</span></FormLabel>
                <Select onValueChange={field.onChange} value={field.value} disabled={!selectedReligion}>
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder={selectedReligion ? "Select caste" : "Select religion first"} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {casteOptions.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="subCaste"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Sub Caste</FormLabel>
                <FormControl>
                  <Input placeholder="E.g. Iyer, Nair (optional)" {...field} className="h-11" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="gotra"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gotra <span className="text-muted-foreground text-xs">(Optional)</span></FormLabel>
                <FormControl>
                  <Input placeholder="E.g. Kashyap (optional)" {...field} className="h-11" />
                </FormControl>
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
