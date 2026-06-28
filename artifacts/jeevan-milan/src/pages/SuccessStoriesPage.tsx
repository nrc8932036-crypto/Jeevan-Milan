import { MainLayout } from "@/components/layout/MainLayout";
import { useListSuccessStories, getListSuccessStoriesQueryKey } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function SuccessStoriesPage() {
  const { data: successStories, isLoading } = useListSuccessStories({
    query: {
      queryKey: getListSuccessStoriesQueryKey()
    }
  });

  return (
    <MainLayout>
      <div className="bg-primary/5 py-12 md:py-20 border-b border-border">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Stories of Forever</h1>
          <p className="text-xl text-muted-foreground">
            Read heartwarming stories of couples who found their perfect match on Jeevan Milan. 
            Your success story could be next.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Loading success stories...</div>
        ) : !successStories?.length ? (
          <div className="text-center py-12 text-muted-foreground">Check back soon for new success stories!</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {successStories.map((story, i) => (
              <motion.div 
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="h-full"
              >
                <Card className="overflow-hidden border-border hover:shadow-lg transition-shadow h-full flex flex-col">
                  <div className="aspect-[4/3] bg-muted relative">
                    {story.photoUrl ? (
                      <img src={story.photoUrl} alt={`${story.brideName} & ${story.groomName}`} className="object-cover w-full h-full" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-primary/5 text-primary">
                        <Heart className="h-16 w-16 opacity-20" />
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-4 text-sm text-secondary font-medium">
                      <CheckCircle2 className="h-4 w-4" />
                      Married in {story.marriageYear}
                    </div>
                    <h3 className="font-serif font-bold text-2xl mb-4 text-foreground">
                      {story.brideName} & {story.groomName}
                    </h3>
                    <p className="text-muted-foreground text-sm flex-1 leading-relaxed">"{story.story}"</p>
                    {story.city && (
                      <div className="mt-6 pt-4 border-t border-border flex items-center text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {story.city}
                      </div>
                    )}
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
