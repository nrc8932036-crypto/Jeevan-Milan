import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { useSearchProfiles, getSearchProfilesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Briefcase, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function SearchPage() {
  const [gender, setGender] = useState<"male" | "female" | "">("");
  const [searchCity, setSearchCity] = useState("");
  const [activeCity, setActiveCity] = useState("");
  const [religion, setReligion] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const { data: searchResults, isLoading } = useSearchProfiles(
    { gender: gender || undefined, city: activeCity || undefined, religion: religion || undefined },
    { query: { queryKey: getSearchProfilesQueryKey({ gender: gender || undefined, city: activeCity || undefined, religion: religion || undefined }) } }
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveCity(searchCity);
  };

  const calcAge = (dob: string | null | undefined) => {
    if (!dob) return null;
    return new Date().getFullYear() - new Date(dob).getFullYear();
  };

  const totalProfiles = searchResults?.profiles?.length ?? 0;

  return (
    <MainLayout>
      {/* Search Header */}
      <div className="bg-gradient-to-br from-primary/8 via-card to-card py-10 border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">वर / वधु खोजें</h1>
          <p className="text-muted-foreground mb-8">Find Your Perfect Match</p>

          {/* Gender Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-5">
            <button
              onClick={() => setGender("")}
              className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all ${gender === "" ? "bg-foreground text-background border-foreground" : "bg-card border-border text-foreground hover:border-foreground/50"}`}
            >
              सभी Profiles
            </button>
            <button
              onClick={() => setGender("male")}
              className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all flex items-center gap-1.5 ${gender === "male" ? "bg-blue-600 text-white border-blue-600" : "bg-card border-border text-foreground hover:border-blue-400"}`}
            >
              🤵 वर (Groom)
            </button>
            <button
              onClick={() => setGender("female")}
              className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all flex items-center gap-1.5 ${gender === "female" ? "bg-primary text-white border-primary" : "bg-card border-border text-foreground hover:border-primary/50"}`}
            >
              👰 वधु (Bride)
            </button>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex gap-3 max-w-2xl">
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="शहर से खोजें... (Delhi, Mumbai, Bangalore...)"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="pl-9 bg-card rounded-xl border-border/70 h-11"
              />
            </div>
            <Button type="submit" className="h-11 px-6 rounded-xl">
              <Search className="h-4 w-4 mr-1" /> Search
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-11 px-4 rounded-xl border-border/70"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </form>

          {/* Extra Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 flex flex-wrap gap-3"
            >
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-foreground">Religion:</label>
                <select
                  value={religion}
                  onChange={(e) => setReligion(e.target.value)}
                  className="text-sm bg-card border border-border rounded-lg px-3 py-1.5 text-foreground"
                >
                  <option value="">All Religions</option>
                  <option value="Hindu">Hindu</option>
                  <option value="Muslim">Muslim</option>
                  <option value="Christian">Christian</option>
                  <option value="Sikh">Sikh</option>
                  <option value="Jain">Jain</option>
                  <option value="Buddhist">Buddhist</option>
                </select>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => { setGender(""); setSearchCity(""); setActiveCity(""); setReligion(""); }}
                className="text-muted-foreground hover:text-foreground text-sm"
              >
                Clear All
              </Button>
            </motion.div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-10">
        {!isLoading && (
          <p className="text-sm text-muted-foreground mb-6 font-medium">
            {totalProfiles > 0 ? `${totalProfiles} profiles found` : "No profiles found"}
            {gender ? ` · ${gender === "male" ? "Groom" : "Bride"} profiles` : ""}
            {activeCity ? ` · ${activeCity}` : ""}
          </p>
        )}

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-muted rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : totalProfiles === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <Heart className="w-16 h-16 mx-auto mb-4 text-primary/25" />
            <h3 className="text-xl font-serif font-semibold text-foreground mb-2">No profiles found</h3>
            <p>Try adjusting your filters or search in a different city.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {searchResults?.profiles?.map((profile, i) => (
              <motion.div
                key={profile.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
              >
                <Card className="overflow-hidden border-border hover:shadow-xl transition-all duration-300 group">
                  <div className="aspect-[3/4] bg-muted relative">
                    {profile.profilePhoto ? (
                      <img
                        src={profile.profilePhoto}
                        alt={profile.firstName ?? undefined}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/15 to-secondary/10">
                        <Heart className="w-14 h-14 text-primary/30" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    {/* Badges */}
                    <div className="absolute top-2 left-2 flex gap-1">
                      {profile.isEmailVerified && (
                        <span className="bg-green-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">✓ Verified</span>
                      )}
                      {profile.isPremium && (
                        <span className="bg-secondary text-secondary-foreground text-xs font-bold px-2 py-0.5 rounded-full">Premium</span>
                      )}
                    </div>
                    <div className={`absolute top-2 right-2 text-xs font-bold px-2 py-0.5 rounded-full ${profile.gender === "female" ? "bg-primary text-white" : "bg-blue-600 text-white"}`}>
                      {profile.gender === "female" ? "Vadhu" : "Var"}
                    </div>
                    {/* Name on photo */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                      <p className="font-semibold text-sm leading-tight truncate">{profile.firstName} {profile.lastName}</p>
                      <p className="text-xs text-white/75 mt-0.5">
                        {calcAge(profile.dateOfBirth) ? `${calcAge(profile.dateOfBirth)} yrs` : ""}
                        {profile.city ? ` · ${profile.city}` : ""}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="text-xs text-muted-foreground mb-3 space-y-1">
                      {profile.occupation && (
                        <div className="flex items-center gap-1.5">
                          <Briefcase className="w-3 h-3 text-primary" />
                          <span className="truncate">{profile.occupation}</span>
                        </div>
                      )}
                      {(profile.religion || profile.education) && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-primary">•</span>
                          <span className="truncate">{[profile.religion, profile.education].filter(Boolean).join(" · ")}</span>
                        </div>
                      )}
                    </div>
                    <Link href={`/profile/${profile.id}`}>
                      <Button className="w-full text-sm h-9 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border-none transition-colors">
                        View Profile
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
