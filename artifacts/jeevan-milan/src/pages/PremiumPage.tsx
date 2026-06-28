import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import { Link } from "wouter";

export default function PremiumPage() {
  return (
    <MainLayout>
      <div className="bg-card pt-16 pb-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">Premium Membership</h1>
            <p className="text-xl text-muted-foreground">Unlock exclusive features and find your perfect match faster.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Free Tier */}
            <Card className="flex flex-col border-border">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">Basic</CardTitle>
                <CardDescription>Get started on your journey</CardDescription>
                <div className="mt-4 text-4xl font-bold">Free</div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {[
                    "Create full profile",
                    "Upload up to 3 photos",
                    "Basic partner search",
                    "Receive interests",
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="h-5 w-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/register" className="w-full">
                  <Button variant="outline" className="w-full">Current Plan</Button>
                </Link>
              </CardFooter>
            </Card>

            {/* Premium Tier */}
            <Card className="flex flex-col border-primary shadow-xl relative scale-105 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold tracking-wider uppercase">
                Most Popular
              </div>
              <CardHeader className="bg-primary/5 pb-8 rounded-t-xl">
                <CardTitle className="text-2xl font-serif text-primary">Gold</CardTitle>
                <CardDescription>Everything you need for serious matchmaking</CardDescription>
                <div className="mt-4 text-4xl font-bold">₹3,999<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
              </CardHeader>
              <CardContent className="flex-1 pt-6">
                <ul className="space-y-4">
                  {[
                    "Everything in Basic",
                    "Send unlimited messages",
                    "View verified contact numbers",
                    "View hidden photos",
                    "Priority profile listing",
                    "Advanced search filters"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                      <Check className="h-5 w-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full text-lg h-12">Upgrade to Gold</Button>
              </CardFooter>
            </Card>

            {/* Platinum Tier */}
            <Card className="flex flex-col border-border">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">Platinum</CardTitle>
                <CardDescription>Personalized assistance</CardDescription>
                <div className="mt-4 text-4xl font-bold">₹9,999<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {[
                    "Everything in Gold",
                    "Dedicated relationship manager",
                    "Handpicked profile suggestions",
                    "Meeting arrangements",
                    "Profile enhancement services"
                  ].map((feature, i) => (
                     <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <Check className="h-5 w-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full h-12 border-primary text-primary hover:bg-primary hover:text-primary-foreground">Contact Sales</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
