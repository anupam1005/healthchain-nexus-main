import { Activity, Shield, Database, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative py-20 px-4 bg-gradient-hero overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
      
      <div className="container mx-auto text-center relative z-10">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Secure Health Data
            <span className="block bg-gradient-medical bg-clip-text text-transparent">
              On Blockchain
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Decentralized platform where IoT medical devices securely publish, share, and monetize health data with complete transparency and privacy.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button size="lg" className="bg-gradient-medical hover:opacity-90 shadow-medical" onClick={() => navigate("/devices")}>
            <Activity className="mr-2 h-5 w-5" />
            Start Publishing Data
          </Button>
          <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5" onClick={() => navigate("/marketplace")}>
            <Database className="mr-2 h-5 w-5" />
            Explore Marketplace
          </Button>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/10 hover:shadow-medical transition-all duration-300 group">
            <div className="p-3 bg-gradient-primary rounded-lg w-fit mx-auto mb-4 group-hover:animate-pulse-medical">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Blockchain Security</h3>
            <p className="text-muted-foreground">End-to-end encryption with smart contracts ensuring data integrity and access control.</p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-secondary/10 hover:shadow-device transition-all duration-300 group">
            <div className="p-3 bg-gradient-secondary rounded-lg w-fit mx-auto mb-4 group-hover:animate-pulse-medical">
              <Activity className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">IoT Integration</h3>
            <p className="text-muted-foreground">Seamless connection with medical devices for real-time health data collection and sharing.</p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/10 hover:shadow-blockchain transition-all duration-300 group">
            <div className="p-3 bg-gradient-accent rounded-lg w-fit mx-auto mb-4 group-hover:animate-pulse-medical">
              <Zap className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Data Monetization</h3>
            <p className="text-muted-foreground">Researchers and healthcare providers can securely access anonymized data for insights.</p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;