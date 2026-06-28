import { useRoute } from "wouter";
import { useGetUserById, getGetUserByIdQueryKey } from "@workspace/api-client-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, Heart, MapPin, Briefcase, GraduationCap, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function PublicProfilePage() {
  const [, params] = useRoute("/profile/:id");
  const id = params?.id || "";

  const { data: profile, isLoading, error } = useGetUserById(id, {
    query: {
      enabled: !!id,
      queryKey: getGetUserByIdQueryKey(id)
    }
  });

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </MainLayout>
    );
  }

  if (error || !profile) {
    return (
      <MainLayout>
        <div className="flex-1 flex items-center justify-center p-8 text-center">
          <div>
            <h1 className="text-2xl font-serif font-bold text-destructive mb-2">Profile Not Found</h1>
            <p className="text-muted-foreground">The profile you are looking for does not exist or is private.</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-6">
            <Card className="overflow-hidden border-border">
              <div className="aspect-[4/5] bg-muted relative">
                {profile.profilePhoto ? (
                  <img src={profile.profilePhoto} alt={profile.firstName ?? undefined} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-primary/5 text-primary/30">
                    <Heart className="w-24 h-24" />
                  </div>
                )}
              </div>
              <CardContent className="p-6 text-center space-y-4">
                <h1 className="text-2xl font-serif font-bold text-foreground">
                  {profile.firstName} {profile.lastName}
                </h1>
                <div className="text-muted-foreground font-medium">
                  {profile.isEmailVerified ? (
                    <Badge variant="secondary" className="bg-green-100 text-green-800 hover:bg-green-100 border-none">Verified Profile</Badge>
                  ) : (
                    <Badge variant="outline">Pending Verification</Badge>
                  )}
                </div>
                <Button className="w-full">Send Interest</Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4 border-b border-border pb-2">About {profile.firstName}</h2>
              <p className="text-muted-foreground leading-relaxed">
                {profile.bio || "No description provided."}
              </p>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6 flex gap-4 items-start">
                  <div className="p-2 bg-primary/10 rounded-full shrink-0"><MapPin className="w-5 h-5 text-primary" /></div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Location</h3>
                    <p className="text-muted-foreground text-sm">
                      {[profile.city, profile.state, profile.country].filter(Boolean).join(", ") || "Not specified"}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 flex gap-4 items-start">
                  <div className="p-2 bg-primary/10 rounded-full shrink-0"><Briefcase className="w-5 h-5 text-primary" /></div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Career</h3>
                    <p className="text-muted-foreground text-sm">
                      {profile.occupation || "Not specified"}
                      {profile.annualIncome && <><br />Income: {profile.annualIncome}</>}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 flex gap-4 items-start">
                  <div className="p-2 bg-primary/10 rounded-full shrink-0"><Users className="w-5 h-5 text-primary" /></div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Background</h3>
                    <p className="text-muted-foreground text-sm">
                      {profile.religion || "Not specified"}
                      {profile.caste && <><br />{profile.caste}</>}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 flex gap-4 items-start">
                  <div className="p-2 bg-primary/10 rounded-full shrink-0"><GraduationCap className="w-5 h-5 text-primary" /></div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Education</h3>
                    <p className="text-muted-foreground text-sm">
                      {profile.education || "Not specified"}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">Personal Information</h2>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Height</span>
                  <span className="font-medium">{profile.height || "-"}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Marital Status</span>
                  <span className="font-medium">{profile.maritalStatus || "-"}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Diet</span>
                  <span className="font-medium">{profile.diet || "-"}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Gender</span>
                  <span className="font-medium capitalize">{profile.gender}</span>
                </div>
              </div>
            </section>
          </div>
          
        </div>
      </div>
    </MainLayout>
  );
}
