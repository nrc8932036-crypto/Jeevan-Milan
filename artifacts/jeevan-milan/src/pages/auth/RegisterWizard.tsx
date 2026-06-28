import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useRegisterUser, useUpdateMyProfile } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { ProgressBar } from "@/components/registration/ProgressBar";
import { Step1Account, type Step1Data } from "@/components/registration/Step1Account";
import { Step2Personal, type Step2Data } from "@/components/registration/Step2Personal";
import { Step3Religion, type Step3Data } from "@/components/registration/Step3Religion";
import { Step4Education, type Step4Data } from "@/components/registration/Step4Education";
import { Step5Location, type Step5Data } from "@/components/registration/Step5Location";
import { Step6Lifestyle, type Step6Data } from "@/components/registration/Step6Lifestyle";
import { Step7Photo } from "@/components/registration/Step7Photo";

const DRAFT_KEY = "jm_registration_draft";

interface WizardDraft {
  step1?: Partial<Step1Data>;
  step2?: Partial<Step2Data>;
  step3?: Partial<Step3Data>;
  step4?: Partial<Step4Data>;
  step5?: Partial<Step5Data>;
  step6?: Partial<Step6Data>;
  lastStep?: number;
}

function loadDraft(): WizardDraft {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveDraft(draft: WizardDraft) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {}
}

function clearDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {}
}

const variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -60 : 60,
    opacity: 0,
  }),
};

const STEP_TITLES: Record<number, { title: string; subtitle: string }> = {
  1: { title: "Create Your Account", subtitle: "Start your journey to find your perfect life partner" },
  2: { title: "Personal Information", subtitle: "Tell us about yourself" },
  3: { title: "Religion & Community", subtitle: "Share your cultural background" },
  4: { title: "Education & Career", subtitle: "Your professional journey" },
  5: { title: "Location Details", subtitle: "Where are you based?" },
  6: { title: "Lifestyle & Interests", subtitle: "What makes you, you?" },
  7: { title: "Profile Photo", subtitle: "Add a photo to complete your profile" },
};

export default function RegisterWizard() {
  const [, setLocation] = useLocation();
  const { isAuthenticated, login, user } = useAuth();
  const { toast } = useToast();

  const [draft, setDraft] = useState<WizardDraft>(loadDraft);
  const [currentStep, setCurrentStep] = useState<number>(() => {
    if (isAuthenticated && user) {
      return Math.min(user.registrationStep ?? 1, 7);
    }
    return loadDraft().lastStep ?? 1;
  });
  const [direction, setDirection] = useState(1);

  const registerMutation = useRegisterUser();
  const updateProfileMutation = useUpdateMyProfile();

  useEffect(() => {
    if (isAuthenticated && user?.isProfileComplete) {
      setLocation("/dashboard");
    }
  }, [isAuthenticated, user, setLocation]);

  useEffect(() => {
    if (isAuthenticated && user && !user.isProfileComplete) {
      const step = Math.min((user.registrationStep ?? 1) + 1, 7);
      setCurrentStep(step);
    }
  }, [isAuthenticated, user]);

  const updateDraft = (stepKey: keyof WizardDraft, data: unknown) => {
    const updated = { ...draft, [stepKey]: data, lastStep: currentStep };
    setDraft(updated);
    saveDraft(updated);
  };

  const goNext = () => {
    setDirection(1);
    setCurrentStep((s) => Math.min(s + 1, 7));
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrentStep((s) => Math.max(s - 1, 1));
  };

  const showToast = (title: string, description: string, variant?: "destructive") => {
    toast({ title, description, ...(variant ? { variant } : {}) });
  };

  const handleStep1 = async (data: Step1Data) => {
    updateDraft("step1", data);
    registerMutation.mutate(
      {
        data: {
          email: data.email,
          password: data.password,
          phone: data.phone,
          gender: data.gender as "male" | "female" | "other",
        },
      },
      {
        onSuccess: (res) => {
          login(res.token, res.user);
          showToast("Account created!", "Let's build your profile now.");
          goNext();
        },
        onError: (err: any) => {
          showToast(
            "Registration failed",
            err?.data?.error ?? "Could not create your account. Try again.",
            "destructive"
          );
        },
      }
    );
  };

  const saveStep = async (step: number, data: Record<string, unknown>) => {
    return new Promise<void>((resolve, reject) => {
      updateProfileMutation.mutate(
        { data: { ...data, registrationStep: step } },
        {
          onSuccess: () => resolve(),
          onError: (err: any) => reject(err),
        }
      );
    });
  };

  const handleStep2 = async (data: Step2Data) => {
    updateDraft("step2", data);
    try {
      await saveStep(2, data);
      goNext();
    } catch {
      showToast("Save failed", "Could not save your data. Please try again.", "destructive");
    }
  };

  const handleStep3 = async (data: Step3Data) => {
    updateDraft("step3", data);
    try {
      await saveStep(3, data);
      goNext();
    } catch {
      showToast("Save failed", "Could not save your data. Please try again.", "destructive");
    }
  };

  const handleStep4 = async (data: Step4Data) => {
    updateDraft("step4", data);
    try {
      await saveStep(4, data);
      goNext();
    } catch {
      showToast("Save failed", "Could not save your data. Please try again.", "destructive");
    }
  };

  const handleStep5 = async (data: Step5Data) => {
    updateDraft("step5", data);
    try {
      await saveStep(5, data);
      goNext();
    } catch {
      showToast("Save failed", "Could not save your data. Please try again.", "destructive");
    }
  };

  const handleStep6 = async (data: Step6Data) => {
    updateDraft("step6", data);
    try {
      await saveStep(6, data);
      goNext();
    } catch {
      showToast("Save failed", "Could not save your data. Please try again.", "destructive");
    }
  };

  const handleStep7 = async (photoUrl: string | null) => {
    try {
      await saveStep(7, { isProfileComplete: true, registrationStep: 7 });
      clearDraft();
      showToast(
        "🎉 Profile Complete!",
        "Your profile is live. Browse your matches now!"
      );
      setTimeout(() => setLocation("/dashboard"), 1200);
    } catch {
      showToast("Error", "Could not complete your profile. Please try again.", "destructive");
    }
  };

  const handleSaveDraft = async (data: unknown) => {
    updateDraft(`step${currentStep}` as keyof WizardDraft, data);
    if (isAuthenticated) {
      try {
        await saveStep(currentStep, data as Record<string, unknown>);
        showToast("Draft saved", "You can continue later from where you left off.");
      } catch {
        showToast("Draft saved locally", "Progress saved on this device.");
      }
    } else {
      showToast("Draft saved", "Progress saved. Create your account to save to the cloud.");
    }
  };

  const isLoading = registerMutation.isPending || updateProfileMutation.isPending;
  const stepInfo = STEP_TITLES[currentStep] ?? STEP_TITLES[1];

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-rose-50 via-background to-amber-50/30">
      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
        <div className="text-center mb-6">
          <a href="/" className="inline-flex items-center gap-2 group">
            <div className="bg-primary p-1.5 rounded-full">
              <Heart className="h-5 w-5 text-primary-foreground fill-primary-foreground" />
            </div>
            <span className="font-serif font-bold text-xl text-foreground group-hover:text-primary transition-colors">
              Jeevan Milan
            </span>
          </a>
        </div>

        <div className="bg-card rounded-2xl shadow-xl border border-border overflow-hidden">
          <div className="bg-gradient-to-r from-primary/5 to-primary/10 border-b border-border">
            <ProgressBar currentStep={currentStep} />
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-6">
              <h1 className="text-2xl font-serif font-bold text-foreground">
                {stepInfo.title}
              </h1>
              <p className="text-sm text-muted-foreground mt-1">{stepInfo.subtitle}</p>
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentStep}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25, ease: "easeInOut" }}
              >
                {currentStep === 1 && (
                  <Step1Account
                    defaultValues={draft.step1}
                    onNext={handleStep1}
                    isLoading={isLoading}
                  />
                )}
                {currentStep === 2 && (
                  <Step2Personal
                    defaultValues={{
                      ...draft.step2,
                      firstName: (user as any)?.firstName || draft.step2?.firstName || "",
                      lastName: (user as any)?.lastName || draft.step2?.lastName || "",
                    }}
                    onNext={handleStep2}
                    onPrev={goPrev}
                    onSaveDraft={handleSaveDraft}
                    isLoading={isLoading}
                  />
                )}
                {currentStep === 3 && (
                  <Step3Religion
                    defaultValues={draft.step3}
                    onNext={handleStep3}
                    onPrev={goPrev}
                    onSaveDraft={handleSaveDraft}
                    isLoading={isLoading}
                  />
                )}
                {currentStep === 4 && (
                  <Step4Education
                    defaultValues={draft.step4}
                    onNext={handleStep4}
                    onPrev={goPrev}
                    onSaveDraft={handleSaveDraft}
                    isLoading={isLoading}
                  />
                )}
                {currentStep === 5 && (
                  <Step5Location
                    defaultValues={draft.step5}
                    onNext={handleStep5}
                    onPrev={goPrev}
                    onSaveDraft={handleSaveDraft}
                    isLoading={isLoading}
                  />
                )}
                {currentStep === 6 && (
                  <Step6Lifestyle
                    defaultValues={draft.step6}
                    onNext={handleStep6}
                    onPrev={goPrev}
                    onSaveDraft={handleSaveDraft}
                    isLoading={isLoading}
                  />
                )}
                {currentStep === 7 && (
                  <Step7Photo
                    currentPhotoUrl={(user as any)?.profilePhoto ?? null}
                    onNext={handleStep7}
                    onPrev={goPrev}
                    isLoading={isLoading}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Your data is encrypted and never shared without your consent.
        </p>
      </div>
    </div>
  );
}
