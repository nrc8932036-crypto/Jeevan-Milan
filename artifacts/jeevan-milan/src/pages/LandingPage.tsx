import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, ShieldCheck, Star, Users, CheckCircle2, Mail, PhoneCall } from "lucide-react";
import { useListSuccessStories, getListSuccessStoriesQueryKey } from "@workspace/api-client-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function LandingPage() {
  const { data: successStories } = useListSuccessStories({
    query: {
      queryKey: getListSuccessStoriesQueryKey(),
    }
  });

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-card pt-20 pb-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/5"></div>
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-secondary font-serif italic text-2xl md:text-3xl mb-4">जीवन साथी मिले</h2>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 leading-tight">
                Find Your Perfect <br />
                <span className="text-primary">Life Partner</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Join India's most trusted premium matrimonial platform. We bring families together with grace, trust, and tradition.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/register">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14 rounded-full shadow-lg hover:shadow-xl transition-all">
                    Register Free
                  </Button>
                </Link>
                <Link href="/search">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 rounded-full border-2 border-primary/20 hover:border-primary/50 bg-background/50 backdrop-blur">
                    Search Partner
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -bottom-16 -left-16 text-primary/10 rotate-12">
          <svg width="300" height="300" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 0 C50 27.614 27.614 50 0 50 C27.614 50 50 72.386 50 100 C50 72.386 72.386 50 100 50 C72.386 50 50 27.614 50 0 Z" />
          </svg>
        </div>
        <div className="absolute top-16 -right-16 text-secondary/10 -rotate-12">
          <svg width="200" height="200" viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 0 C50 27.614 27.614 50 0 50 C27.614 50 50 72.386 50 100 C50 72.386 72.386 50 100 50 C72.386 50 50 27.614 50 0 Z" />
          </svg>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Why Choose Jeevan Milan</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full mb-6"></div>
            <p className="text-muted-foreground text-lg">We provide a secure, curated environment for you to find your perfect match with complete peace of mind.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Verified Profiles", desc: "Every profile undergoes rigorous manual verification for complete trust." },
              { icon: Heart, title: "Privacy Protected", desc: "Your photos and contact details are visible only to accepted matches." },
              { icon: Star, title: "Premium Matches", desc: "Intelligent matchmaking algorithm based on values, lifestyle, and background." },
              { icon: Users, title: "Family Focused", desc: "Designed to involve families while respecting individual choices." }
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

      {/* Stats / Why Choose Us */}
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

      {/* Success Stories */}
      <section className="py-24 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Stories of Forever</h2>
              <div className="h-1 w-20 bg-secondary rounded-full mb-6"></div>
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
                className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm"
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

      {/* FAQ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
          </div>
          
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left font-semibold text-lg">How does the verification process work?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Every profile registered on Jeevan Milan goes through a manual screening process. We verify phone numbers through OTP, and require an official ID for the "Verified" badge. We also check social presence to ensure authenticity.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left font-semibold text-lg">Is my data safe and private?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Absolutely. We employ bank-level security for your data. You have complete control over who can see your photos and contact details. You can choose to show them only to premium members or matches you have explicitly accepted.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left font-semibold text-lg">Can I search for profiles for free?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Yes, registering and searching for profiles is completely free. However, to initiate contact, send personalized messages, or view hidden photos, a premium membership is required.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left font-semibold text-lg">Do you cater to specific communities or religions?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Jeevan Milan is inclusive of all Indian communities, religions, and castes. Our advanced search filters allow you to narrow down your preferences exactly as per your family's requirements.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Contact Form CTA */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto bg-primary rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 text-primary-foreground flex flex-col justify-center bg-[url('https://images.unsplash.com/photo-1544111756-32d84db8d8d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center relative">
                <div className="absolute inset-0 bg-primary/90"></div>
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
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); /* Static form */ }}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">First Name</label>
                      <Input placeholder="John" className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Last Name</label>
                      <Input placeholder="Doe" className="bg-background" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <Input type="email" placeholder="john@example.com" className="bg-background" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Message</label>
                    <Textarea placeholder="How can we help you?" className="bg-background min-h-[120px]" />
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
