import NavHeader from "@/components/NavHeader";
import DataMarketplace from "@/components/DataMarketplace";

const Marketplace = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavHeader />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-medical bg-clip-text text-transparent">
            Health Data Marketplace
          </h1>
          <p className="text-muted-foreground mt-2">
            Buy, sell, and access health data securely through blockchain transactions
          </p>
        </div>
        <DataMarketplace />
      </div>
    </div>
  );
};

export default Marketplace;