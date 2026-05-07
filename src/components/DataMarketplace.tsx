import { useState } from "react";
import { Search, Filter, Eye, Download, Shield, Clock, Star, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface DataListing {
  id: string;
  title: string;
  description: string;
  dataType: string;
  price: number;
  currency: string;
  provider: string;
  samples: number;
  duration: string;
  privacy: 'anonymized' | 'aggregated' | 'synthetic';
  rating: number;
  purchases: number;
  tags: string[];
  isPopular?: boolean;
  discount?: number;
}

const DataMarketplace = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const dataListings: DataListing[] = [
    {
      id: '1',
      title: 'Cardiovascular Health Dataset',
      description: 'Comprehensive heart rate and blood pressure data from 10,000+ patients over 6 months',
      dataType: 'Cardiovascular',
      price: 2.5,
      currency: 'ETH',
      provider: 'MedTech Research',
      samples: 125000,
      duration: '6 months',
      privacy: 'anonymized',
      rating: 4.8,
      purchases: 89,
      tags: ['heart-rate', 'blood-pressure', 'long-term'],
      isPopular: true
    },
    {
      id: '2',
      title: 'Diabetes Monitoring Collection',
      description: 'Blood glucose readings with lifestyle correlations from diabetic patients',
      dataType: 'Metabolic',
      price: 1.8,
      currency: 'ETH',
      provider: 'EndoHealth Labs',
      samples: 75000,
      duration: '4 months',
      privacy: 'aggregated',
      rating: 4.6,
      purchases: 67,
      tags: ['glucose', 'diabetes', 'lifestyle'],
      discount: 15
    },
    {
      id: '3',
      title: 'Sleep Pattern Analytics',
      description: 'Detailed sleep metrics including REM cycles, heart rate variability during sleep',
      dataType: 'Neurological',
      price: 3.2,
      currency: 'ETH',
      provider: 'SleepTech Solutions',
      samples: 50000,
      duration: '8 months',
      privacy: 'anonymized',
      rating: 4.9,
      purchases: 156,
      tags: ['sleep', 'rem', 'circadian'],
      isPopular: true
    },
    {
      id: '4',
      title: 'Temperature Variation Study',
      description: 'Body temperature fluctuations across different demographics and conditions',
      dataType: 'General Health',
      price: 0.9,
      currency: 'ETH',
      provider: 'ThermalMed Research',
      samples: 30000,
      duration: '3 months',
      privacy: 'synthetic',
      rating: 4.3,
      purchases: 34,
      tags: ['temperature', 'demographics', 'patterns']
    }
  ];

  const filteredListings = dataListings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || 
                           listing.dataType.toLowerCase().includes(selectedCategory.toLowerCase());
    
    return matchesSearch && matchesCategory;
  });

  const getPrivacyColor = (privacy: string) => {
    switch (privacy) {
      case 'anonymized': return 'bg-success/10 text-success border-success/20';
      case 'aggregated': return 'bg-warning/10 text-warning border-warning/20';
      case 'synthetic': return 'bg-accent/10 text-accent border-accent/20';
      default: return 'bg-muted';
    }
  };

  const purchaseData = (listingId: string) => {
    const listing = dataListings.find(l => l.id === listingId);
    toast({
      title: "Purchase Initiated",
      description: `Processing purchase of "${listing?.title}" for ${listing?.price} ${listing?.currency}...`,
    });
    
    // Simulate blockchain transaction
    setTimeout(() => {
      toast({
        title: "Purchase Complete",
        description: `Successfully purchased "${listing?.title}"! Access granted.`,
      });
    }, 3000);
  };

  const previewData = (listingId: string) => {
    const listing = dataListings.find(l => l.id === listingId);
    toast({
      title: "Preview Mode",
      description: `Generating preview for "${listing?.title}"...`,
    });
  };

  const handleAdvancedFilters = () => {
    toast({
      title: "Advanced Filters",
      description: "Opening advanced filter options...",
    });
  };

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Health Data Marketplace</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover and access premium health datasets for research, development, and insights
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search datasets, providers, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" size="default" onClick={handleAdvancedFilters}>
              <Filter className="mr-2 h-4 w-4" />
              Advanced Filters
            </Button>
          </div>

          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All Data</TabsTrigger>
              <TabsTrigger value="cardiovascular">Cardiovascular</TabsTrigger>
              <TabsTrigger value="metabolic">Metabolic</TabsTrigger>
              <TabsTrigger value="neurological">Neurological</TabsTrigger>
              <TabsTrigger value="general">General</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Data Listings */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => (
            <Card key={listing.id} className="relative overflow-hidden hover:shadow-medical transition-all duration-300 group">
              {listing.isPopular && (
                <div className="absolute top-4 right-4 z-10">
                  <Badge className="bg-gradient-medical text-white">
                    <TrendingUp className="mr-1 h-3 w-3" />
                    Popular
                  </Badge>
                </div>
              )}
              
              {listing.discount && (
                <div className="absolute top-4 left-4 z-10">
                  <Badge variant="destructive">
                    -{listing.discount}% OFF
                  </Badge>
                </div>
              )}

              <CardHeader className="pb-3">
                <CardTitle className="text-lg leading-tight">{listing.title}</CardTitle>
                <CardDescription className="text-sm">{listing.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className={getPrivacyColor(listing.privacy)}>
                    <Shield className="mr-1 h-3 w-3" />
                    {listing.privacy}
                  </Badge>
                  <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{listing.rating}</span>
                    <span>({listing.purchases})</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Samples</div>
                    <div className="font-medium">{listing.samples.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Duration</div>
                    <div className="font-medium">{listing.duration}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {listing.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="border-t pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-2xl font-bold text-primary">
                        {listing.price} {listing.currency}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        by {listing.provider}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => previewData(listing.id)}
                    >
                      <Eye className="mr-2 h-3 w-3" />
                      Preview
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-1 bg-gradient-medical hover:opacity-90"
                      onClick={() => purchaseData(listing.id)}
                    >
                      <Download className="mr-2 h-3 w-3" />
                      Purchase
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredListings.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No datasets found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default DataMarketplace;