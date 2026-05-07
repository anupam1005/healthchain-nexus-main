import NavHeader from "@/components/NavHeader";
import DeviceSimulation from "@/components/DeviceSimulation";

const Devices = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavHeader />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-medical bg-clip-text text-transparent">
            IoT Device Management
          </h1>
          <p className="text-muted-foreground mt-2">
            Register, monitor, and manage your connected health devices
          </p>
        </div>
        <DeviceSimulation />
      </div>
    </div>
  );
};

export default Devices;