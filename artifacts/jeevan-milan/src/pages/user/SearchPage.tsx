import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { useSearchProfiles, getSearchProfilesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Heart, MapPin, Briefcase } from "lucide-react";
import { Link } from "wouter";

export default function SearchPage() {
  const [searchCity, setSearchCity] = useState("");
  const [debouncedCity, setDebouncedCity] = useState("");

  const { data: searchResults, isLoading } = useSearchProfiles({
    city: debouncedCity || undefined,
  }, {
    query: {
      queryKey: getSearchProfilesQueryKey({ city: debouncedCity || undefined })
    }
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setDebouncedCity(searchCity);
  };

  return (
    <MainLayout>
      <div className="bg-primary/5 py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-serif font-bold text-foreground mb-6">Find Your Perfect Match</h1>
          <form onSubmit={handleSearch} className="flex gap-4 max-w-2xl bg-card p-4 rounded-xl shadow-sm border border-border">
            <Input 
              placeholder="Search by city..." 
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="flex-1"
            />
            <Button type="submit">Search</Button>
          </form>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {isLoading ? (
          <div className="text-center py-12">Loading profiles...</div>
        ) : searchResults?.profiles?.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">No profiles found matching your criteria.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults?.profiles?.map(profile => (
              <Card key={profile.id} className="overflow-hidden hover:shadow-lg transition-shadow border-border">
                <div className="aspect-square bg-muted relative">
                  {profile.profilePhoto ? (
                    <img src={profile.profilePhoto} alt={profile.firstName ?? undefined} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-primary/5 text-primary/30">
                      <Heart className="w-16 h-16" />
                    </div>
                  )}
                  {profile.isPremium && (
                    <div className="absolute top-4 right-4 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      Premium
                    </div>
                  )}
                </div>
                <CardContent className="p-6">
                  <h3 className="font-serif font-bold text-xl mb-1 text-foreground">
                    {profile.firstName} {profile.lastName}
                  </h3>
                  <div className="text-sm text-muted-foreground mb-4">
                    {profile.dateOfBirth ? `${new Date().getFullYear() - new Date(profile.dateOfBirth).getFullYear()}` : "Age N/A"} yrs • {profile.height || "Height N/A"} • {profile.religion || "Religion N/A"}
                  </div>
                  
                  <div className="space-y-2 mb-6 text-sm">
                    {profile.city && (
                      <div className="flex items-center gap-2 text-foreground/80">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span>{profile.city}, {profile.state}</span>
                      </div>
                    )}
                    {profile.occupation && (
                      <div className="flex items-center gap-2 text-foreground/80">
                        <Briefcase className="w-4 h-4 text-primary" />
                        <span>{profile.occupation}</span>
                      </div>
                    )}
                  </div>
                  
                  <Link href={`/profile/${profile.id}`}>
                    <Button className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border-none">
                      View Full Profile
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
