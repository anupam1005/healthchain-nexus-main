import NavHeader from "@/components/NavHeader";
import HeroSection from "@/components/HeroSection";
import DeviceSimulation from "@/components/DeviceSimulation";
import DataMarketplace from "@/components/DataMarketplace";
import BlockchainIntegration from "@/components/BlockchainIntegration";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavHeader />
      <HeroSection />
      <DeviceSimulation />
      <DataMarketplace />
      <BlockchainIntegration />
    </div>
  );
};

export default Index;
