import { motion } from "framer-motion";
import { Check } from "lucide-react";

const STEPS = [
  { number: 1, label: "Account" },
  { number: 2, label: "Personal" },
  { number: 3, label: "Religion" },
  { number: 4, label: "Education" },
  { number: 5, label: "Location" },
  { number: 6, label: "Lifestyle" },
  { number: 7, label: "Photo" },
];

interface ProgressBarProps {
  currentStep: number;
}

export function ProgressBar({ currentStep }: ProgressBarProps) {
  return (
    <div className="w-full px-4 py-6">
      <div className="relative flex items-center justify-between max-w-3xl mx-auto">
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-border z-0">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          />
        </div>

        {STEPS.map((step) => {
          const isCompleted = step.number < currentStep;
          const isCurrent = step.number === currentStep;
          const isPending = step.number > currentStep;

          return (
            <div key={step.number} className="relative z-10 flex flex-col items-center gap-1.5">
              <motion.div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-300 ${
                  isCompleted
                    ? "bg-primary border-primary text-primary-foreground"
                    : isCurrent
                    ? "bg-primary/10 border-primary text-primary"
                    : "bg-background border-border text-muted-foreground"
                }`}
                initial={false}
                animate={{
                  scale: isCurrent ? 1.1 : 1,
                }}
                transition={{ duration: 0.2 }}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <span>{step.number}</span>
                )}
              </motion.div>
              <span
                className={`text-xs font-medium hidden sm:block ${
                  isCurrent
                    ? "text-primary"
                    : isCompleted
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-4">
        <span className="text-xs text-muted-foreground">
          Step {currentStep} of {STEPS.length} — {STEPS[currentStep - 1]?.label}
        </span>
      </div>
    </div>
  );
}
