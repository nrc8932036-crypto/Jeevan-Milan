import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ArrowRight, Loader2, Save } from "lucide-react";

const FOOD_PREFS = ["Vegetarian", "Non-Vegetarian", "Eggetarian", "Vegan", "Jain Vegetarian", "No Preference"];
const SMOKING_OPTS = ["Non-Smoker", "Occasionally", "Regular Smoker", "Trying to Quit"];
const DRINKING_OPTS = ["Non-Drinker", "Occasionally", "Regular Drinker", "Prefer Not To Say"];

const HOBBIES_SUGGESTIONS = [
  "Reading", "Travelling", "Cooking", "Music", "Dancing", "Photography",
  "Painting", "Gaming", "Fitness", "Yoga", "Cricket", "Movies",
];

const step6Schema = z.object({
  diet: z.string().min(1, "Food preference is required"),
  smoking: z.string().min(1, "Smoking preference is required"),
  drinking: z.string().min(1, "Drinking preference is required"),
  hobbies: z.string().min(1, "Please add at least one hobby / interest"),
  bio: z
    .string()
    .min(100, "About Me must be at least 100 characters")
    .max(1000, "About Me must be under 1000 characters"),
});

export type Step6Data = z.infer<typeof step6Schema>;

interface Step6LifestyleProps {
  defaultValues?: Partial<Step6Data>;
  onNext: (data: Step6Data) => void;
  onPrev: () => void;
  onSaveDraft: (data: Partial<Step6Data>) => void;
  isLoading?: boolean;
}

export function Step6Lifestyle({ defaultValues, onNext, onPrev, onSaveDraft, isLoading }: Step6LifestyleProps) {
  const form = useForm<Step6Data>({
    resolver: zodResolver(step6Schema),
    defaultValues: {
      diet: defaultValues?.diet ?? "",
      smoking: defaultValues?.smoking ?? "",
      drinking: defaultValues?.drinking ?? "",
      hobbies: defaultValues?.hobbies ?? "",
      bio: defaultValues?.bio ?? "",
    },
  });

  const bio = form.watch("bio");
  const bioLen = bio?.length ?? 0;
  const hobbies = form.watch("hobbies");

  const toggleHobby = (hobby: string) => {
    const current = hobbies ? hobbies.split(", ").filter(Boolean) : [];
    const updated = current.includes(hobby)
      ? current.filter((h) => h !== hobby)
      : [...current, hobby];
    form.setValue("hobbies", updated.join(", "), { shouldValidate: true });
  };

  const activeHobbies = hobbies ? hobbies.split(", ").filter(Boolean) : [];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onNext)} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="diet"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Food Preference <span className="text-destructive">*</span></FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {FOOD_PREFS.map((f) => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="smoking"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Smoking <span className="text-destructive">*</span></FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {SMOKING_OPTS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="drinking"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Drinking <span className="text-destructive">*</span></FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {DRINKING_OPTS.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="hobbies"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Hobbies & Interests <span className="text-destructive">*</span></FormLabel>
              <div className="flex flex-wrap gap-2 mb-2">
                {HOBBIES_SUGGESTIONS.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => toggleHobby(h)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                      activeHobbies.includes(h)
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
              <FormControl>
                <input
                  type="hidden"
                  {...field}
                />
              </FormControl>
              <div className="mt-1">
                <input
                  type="text"
                  value={field.value}
                  onChange={(e) => field.onChange(e.target.value)}
                  placeholder="Or type custom hobbies, comma-separated"
                  className="w-full h-9 px-3 text-sm rounded-md border border-input bg-transparent focus:outline-none focus:ring-1 focus:ring-ring"
                />
              </div>
              <FormDescription className="text-xs">Click tags above or type your own interests</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>
                About Me <span className="text-destructive">*</span>
                <span className={`ml-2 text-xs font-normal ${bioLen < 100 ? "text-destructive" : "text-muted-foreground"}`}>
                  ({bioLen}/1000 — minimum 100 characters)
                </span>
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell potential matches about yourself — your personality, values, what you're looking for in a life partner, and what makes you unique…"
                  rows={5}
                  className="resize-none"
                  {...field}
                />
              </FormControl>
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
