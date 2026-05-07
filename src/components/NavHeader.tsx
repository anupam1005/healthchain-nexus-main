import { Activity, Shield, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const NavHeader = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleNavClick = (path: string, section: string) => {
    navigate(path);
    toast({
      title: `${section} Section`,
      description: `Navigating to ${section} dashboard...`,
    });
  };

  const handleConnectWallet = () => {
    toast({
      title: "Wallet Connection",
      description: "Connecting to Web3 wallet... (Demo mode)",
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-gradient-medical rounded-lg">
            <Activity className="h-6 w-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-medical bg-clip-text text-transparent">
              HealthChain Nexus
            </h1>
            <p className="text-xs text-muted-foreground">Decentralized Health Data</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Button variant="ghost" size="sm" onClick={() => handleNavClick("/dashboard", "Dashboard")}>Dashboard</Button>
          <Button variant="ghost" size="sm" onClick={() => handleNavClick("/devices", "Devices")}>Devices</Button>
          <Button variant="ghost" size="sm" onClick={() => handleNavClick("/marketplace", "Marketplace")}>Marketplace</Button>
          <Button variant="ghost" size="sm" onClick={() => handleNavClick("/analytics", "Analytics")}>Analytics</Button>
        </nav>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-sm">
            <Shield className="h-4 w-4 text-success" />
            <span className="text-muted-foreground">Secured</span>
          </div>
          <Button size="sm" className="bg-gradient-medical hover:opacity-90" onClick={handleConnectWallet}>
            Connect Wallet
          </Button>
        </div>
      </div>
    </header>
  );
};

export default NavHeader;