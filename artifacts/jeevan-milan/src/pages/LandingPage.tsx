import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Heart, ShieldCheck, Star, Users, CheckCircle2, Mail, PhoneCall, Search, MapPin, Briefcase,
} from "lucide-react";
import {
  useListSuccessStories, getListSuccessStoriesQueryKey,
  useSearchProfiles, getSearchProfilesQueryKey,
} from "@workspace/api-client-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function LandingPage() {
  const [profileGender, setProfileGender] = useState<"male" | "female" | "">("");
  const [profileCity, setProfileCity] = useState("");
  const [activeCity, setActiveCity] = useState("");

  const { data: featuredProfiles, isLoading: profilesLoading } = useSearchProfiles(
    { gender: profileGender || undefined, city: activeCity || undefined },
    { query: { queryKey: getSearchProfilesQueryKey({ gender: profileGender || undefined, city: activeCity || undefined }) } }
  );

  const { data: successStories } = useListSuccessStories({
    query: { queryKey: getListSuccessStoriesQueryKey() }
  });

  const handleProfileSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveCity(profileCity);
  };

  const calcAge = (dob: string | null | undefined) => {
    if (!dob) return null;
    return new Date().getFullYear() - new Date(dob).getFullYear();
  };

  return (
    <MainLayout>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-card pt-20 pb-28">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/5" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
                <Heart className="h-4 w-4 text-primary fill-primary" />
                <span className="text-sm font-medium text-primary">50,000+ Verified Profiles</span>
              </div>
              <h2 className="text-secondary font-serif italic text-2xl md:text-3xl mb-4">जीवन साथी मिले</h2>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 leading-tight">
                Find Your Perfect<br />
                <span className="text-primary">Life Partner</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                India's most trusted premium matrimonial platform — bringing families together with grace, trust, and tradition.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14 rounded-full shadow-lg hover:shadow-xl transition-all">
                    Register Free
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 rounded-full border-2 border-primary/20 hover:border-primary/50 bg-background/50 backdrop-blur">
                    Sign In
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute -bottom-16 -left-16 text-primary/8 rotate-12">
          <svg width="300" height="300" viewBox="0 0 100 100" fill="currentColor"><path d="M50 0 C50 27.614 27.614 50 0 50 C27.614 50 50 72.386 50 100 C50 72.386 72.386 50 100 50 C72.386 50 50 27.614 50 0 Z" /></svg>
        </div>
        <div className="absolute top-16 -right-16 text-secondary/8 -rotate-12">
          <svg width="200" height="200" viewBox="0 0 100 100" fill="currentColor"><path d="M50 0 C50 27.614 27.614 50 0 50 C27.614 50 50 72.386 50 100 C50 72.386 72.386 50 100 50 C72.386 50 50 27.614 50 0 Z" /></svg>
        </div>
      </section>

      {/* ─── FEATURED PROFILES + SEARCH ─── */}
      <section className="py-16 bg-gradient-to-b from-background to-card/60">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">वर / वधु खोजें</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-4" />
            <p className="text-muted-foreground text-lg">हजारों verified profiles में से अपना जीवनसाथी चुनें</p>
          </div>

          {/* Filter + Search Bar */}
          <div className="flex flex-col items-center gap-4 mb-10">
            {/* Gender Pills */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <button
                onClick={() => setProfileGender("")}
                className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all ${profileGender === "" ? "bg-foreground text-background border-foreground" : "bg-card border-border text-foreground hover:border-foreground/50"}`}
              >
                सभी Profiles
              </button>
              <button
                onClick={() => setProfileGender("male")}
                className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all flex items-center gap-1.5 ${profileGender === "male" ? "bg-blue-600 text-white border-blue-600" : "bg-card border-border text-foreground hover:border-blue-400"}`}
              >
                🤵 वर (Groom)
              </button>
              <button
                onClick={() => setProfileGender("female")}
                className={`px-5 py-2 rounded-full text-sm font-semibold border-2 transition-all flex items-center gap-1.5 ${profileGender === "female" ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground hover:border-primary/50"}`}
              >
                👰 वधु (Bride)
              </button>
            </div>

            {/* City Search */}
            <form onSubmit={handleProfileSearch} className="flex gap-2 w-full max-w-md">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="शहर से खोजें... (Delhi, Mumbai...)"
                  value={profileCity}
                  onChange={(e) => setProfileCity(e.target.value)}
                  className="pl-9 rounded-full border-border/70 bg-card"
                />
              </div>
              <Button type="submit" size="sm" className="rounded-full px-5">
                <Search className="h-4 w-4" />
              </Button>
            </form>
          </div>

          {/* Profile Grid */}
          {profilesLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-muted rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (featuredProfiles?.profiles?.length ?? 0) === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Heart className="w-12 h-12 mx-auto mb-4 text-primary/30" />
              <p>No profiles found. Try a different filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
              {featuredProfiles?.profiles?.slice(0, 12).map((profile, i) => (
                <motion.div
                  key={profile.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                >
                  <Link href={`/profile/${profile.id}`}>
                    <div className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer">
                      {profile.profilePhoto ? (
                        <img
                          src={profile.profilePhoto}
                          alt={`${profile.firstName ?? ""} ${profile.lastName ?? ""}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/20 via-secondary/10 to-primary/5 flex items-center justify-center">
                          <Heart className="w-10 h-10 text-primary/40" />
                        </div>
                      )}
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                      {/* Gender badge */}
                      <div className={`absolute top-2 right-2 text-xs font-bold px-2 py-0.5 rounded-full ${profile.gender === "female" ? "bg-primary text-white" : "bg-blue-600 text-white"}`}>
                        {profile.gender === "female" ? "Vadhu" : "Var"}
                      </div>
                      {/* Info */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                        <p className="font-semibold text-sm leading-tight truncate">
                          {profile.firstName} {profile.lastName}
                        </p>
                        <p className="text-xs text-white/75 mt-0.5 truncate">
                          {calcAge(profile.dateOfBirth) ? `${calcAge(profile.dateOfBirth)} yrs` : ""}
                          {profile.city ? ` · ${profile.city}` : ""}
                        </p>
                      </div>
                      {/* Hover border */}
                      <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/70 rounded-2xl transition-colors duration-300" />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}

          {/* View All CTA */}
          <div className="text-center mt-10">
            <Link href="/search">
              <Button size="lg" variant="outline" className="rounded-full px-10 border-2 border-primary/30 hover:border-primary text-primary hover:bg-primary/5 font-semibold">
                सभी Profiles देखें →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Why Choose Jeevan Milan</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground text-lg">A secure, curated environment to find your perfect match with complete peace of mind.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Verified Profiles", desc: "Every profile undergoes rigorous manual verification for complete trust." },
              { icon: Heart, title: "Privacy Protected", desc: "Your photos and contact details are visible only to accepted matches." },
              { icon: Star, title: "Premium Matches", desc: "Intelligent matchmaking based on values, lifestyle, and background." },
              { icon: Users, title: "Family Focused", desc: "Designed to involve families while respecting individual choices." },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-card p-8 rounded-2xl border border-border/50 text-center hover:shadow-xl hover:border-primary/20 transition-all group"
              >
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="h-8 w-8 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-serif font-semibold text-xl mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-primary-foreground/20">
            <div className="p-4">
              <div className="text-5xl font-serif font-bold mb-2">50,000+</div>
              <div className="text-primary-foreground/80 font-medium uppercase tracking-wider">Verified Members</div>
            </div>
            <div className="p-4 pt-12 md:pt-4">
              <div className="text-5xl font-serif font-bold mb-2">10,000+</div>
              <div className="text-primary-foreground/80 font-medium uppercase tracking-wider">Happy Marriages</div>
            </div>
            <div className="p-4 pt-12 md:pt-4">
              <div className="text-5xl font-serif font-bold mb-2">98%</div>
              <div className="text-primary-foreground/80 font-medium uppercase tracking-wider">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SUCCESS STORIES ─── */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Stories of Forever</h2>
              <div className="h-1 w-20 bg-secondary rounded-full mb-6" />
              <p className="text-muted-foreground text-lg">Real couples who found their forever on Jeevan Milan.</p>
            </div>
            <Link href="/success-stories">
              <Button variant="outline" className="shrink-0">View All Stories</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories?.slice(0, 3).map((story, i) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="aspect-[4/3] bg-muted relative">
                  {story.photoUrl ? (
                    <img src={story.photoUrl} alt={`${story.brideName} & ${story.groomName}`} className="object-cover w-full h-full" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-primary/5 text-primary">
                      <Heart className="h-12 w-12 opacity-20" />
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4 text-sm text-secondary font-medium">
                    <CheckCircle2 className="h-4 w-4" />
                    Married in {story.marriageYear}
                  </div>
                  <h3 className="font-serif font-semibold text-xl mb-3 text-foreground">
                    {story.brideName} & {story.groomName}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3">"{story.story}"</p>
                  {story.city && <p className="mt-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">{story.city}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">How It Works</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Create Profile", desc: "Register and fill your complete profile in our easy 7-step wizard.", icon: Users },
              { step: "02", title: "Search & Match", desc: "Browse verified profiles filtered by religion, city, profession and more.", icon: Search },
              { step: "03", title: "Connect", desc: "Send interest, chat, and start your journey to a happy marriage.", icon: Heart },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="text-center relative"
              >
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 right-0 w-1/2 border-t-2 border-dashed border-primary/20 translate-x-1/2" />
                )}
                <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6 mx-auto">
                  <item.icon className="h-9 w-9 text-primary" />
                  <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-serif font-semibold text-xl mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
          </div>
          <Accordion type="single" collapsible className="w-full">
            {[
              { q: "How does the verification process work?", a: "Every profile undergoes manual screening. We verify phone numbers through OTP and check for authenticity before the Verified badge is awarded." },
              { q: "Is my data safe and private?", a: "Absolutely. Your photos and contact details are shown only to accepted matches. You have full control over your privacy settings." },
              { q: "Can I search for profiles for free?", a: "Yes! Registering and searching is completely free. Premium membership unlocks contact initiation and private photo access." },
              { q: "Do you serve specific communities or religions?", a: "Jeevan Milan is inclusive of all Indian communities, religions, and castes. Our filters let you narrow down exactly as per your family's requirements." },
            ].map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-semibold text-lg">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ─── CONTACT CTA ─── */}
      <section className="py-24 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto bg-primary rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 text-primary-foreground flex flex-col justify-center relative">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544111756-32d84db8d8d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-15" />
                <div className="relative z-10">
                  <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Have Questions?</h2>
                  <p className="text-primary-foreground/80 mb-8 text-lg">Our dedicated relationship managers are here to assist you in your partner search journey.</p>
                  <div className="space-y-4 font-medium">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur">
                        <PhoneCall className="h-5 w-5" />
                      </div>
                      <span>1800-123-4567 (Toll Free)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur">
                        <Mail className="h-5 w-5" />
                      </div>
                      <span>support@jeevanmilan.com</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-12 bg-card">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-6">Send us a message</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">First Name</label>
                      <Input placeholder="Ramesh" className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Last Name</label>
                      <Input placeholder="Sharma" className="bg-background" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <Input type="email" placeholder="you@example.com" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Message</label>
                    <Textarea placeholder="How can we help you?" className="bg-background min-h-[100px]" />
                  </div>
                  <Button type="submit" className="w-full mt-2">Send Message</Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
