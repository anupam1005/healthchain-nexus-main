import { useState, useEffect } from "react";
import { Heart, Activity, Thermometer, Droplets, Brain, Battery } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

interface DeviceData {
  id: string;
  name: string;
  type: string;
  icon: any;
  value: number;
  unit: string;
  status: 'online' | 'offline' | 'syncing';
  battery: number;
  lastUpdate: Date;
  gradient: string;
}

const DeviceSimulation = () => {
  const { toast } = useToast();
  const [devices, setDevices] = useState<DeviceData[]>([
    {
      id: '1',
      name: 'CardioSense Pro',
      type: 'Heart Rate Monitor',
      icon: Heart,
      value: 72,
      unit: 'BPM',
      status: 'online',
      battery: 85,
      lastUpdate: new Date(),
      gradient: 'bg-gradient-primary'
    },
    {
      id: '2',
      name: 'GlucoTracker',
      type: 'Blood Glucose Monitor',
      icon: Droplets,
      value: 95,
      unit: 'mg/dL',
      status: 'online',
      battery: 92,
      lastUpdate: new Date(),
      gradient: 'bg-gradient-secondary'
    },
    {
      id: '3',
      name: 'ThermalSync',
      type: 'Body Temperature Sensor',
      icon: Thermometer,
      value: 98.6,
      unit: '°F',
      status: 'syncing',
      battery: 67,
      lastUpdate: new Date(),
      gradient: 'bg-gradient-accent'
    },
    {
      id: '4',
      name: 'NeuroLink Monitor',
      type: 'Brain Activity Sensor',
      icon: Brain,
      value: 8.2,
      unit: 'Hz',
      status: 'online',
      battery: 74,
      lastUpdate: new Date(),
      gradient: 'bg-gradient-medical'
    }
  ]);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices(prev => prev.map(device => ({
        ...device,
        value: device.type === 'Heart Rate Monitor' 
          ? Math.floor(Math.random() * 20) + 65
          : device.type === 'Blood Glucose Monitor'
          ? Math.floor(Math.random() * 40) + 80
          : device.type === 'Body Temperature Sensor'
          ? Math.round((Math.random() * 2 + 97.5) * 10) / 10
          : Math.round((Math.random() * 5 + 6) * 10) / 10,
        lastUpdate: new Date(),
        battery: Math.max(device.battery - Math.random() * 0.1, 20)
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-success';
      case 'syncing': return 'bg-warning';
      case 'offline': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  const publishToBlockchain = (deviceId: string) => {
    const device = devices.find(d => d.id === deviceId);
    
    setDevices(prev => prev.map(device => 
      device.id === deviceId 
        ? { ...device, status: 'syncing' as const }
        : device
    ));
    
    toast({
      title: "Publishing to Blockchain",
      description: `Publishing ${device?.name} data to blockchain...`,
    });
    
    setTimeout(() => {
      setDevices(prev => prev.map(device => 
        device.id === deviceId 
          ? { ...device, status: 'online' as const }
          : device
      ));
      
      toast({
        title: "Successfully Published",
        description: `${device?.name} data has been securely published to the blockchain!`,
      });
    }, 2000);
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">IoT Device Simulation</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time health data from connected medical devices, securely published to the blockchain
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {devices.map((device) => {
            const IconComponent = device.icon;
            return (
              <Card key={device.id} className="relative overflow-hidden hover:shadow-device transition-all duration-300 group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${device.gradient}`}>
                      <IconComponent className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(device.status)} animate-pulse`}></div>
                      <Badge variant="secondary" className="text-xs">
                        {device.status}
                      </Badge>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{device.name}</CardTitle>
                  <CardDescription>{device.type}</CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">{device.value}</div>
                    <div className="text-sm text-muted-foreground">{device.unit}</div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center space-x-1">
                        <Battery className="h-3 w-3" />
                        <span>Battery</span>
                      </span>
                      <span>{Math.round(device.battery)}%</span>
                    </div>
                    <Progress value={device.battery} className="h-2" />
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    Last update: {device.lastUpdate.toLocaleTimeString()}
                  </div>
                  
                  <Button 
                    size="sm" 
                    className="w-full bg-gradient-medical hover:opacity-90"
                    onClick={() => publishToBlockchain(device.id)}
                    disabled={device.status === 'syncing'}
                  >
                    <Activity className="mr-2 h-3 w-3" />
                    {device.status === 'syncing' ? 'Publishing...' : 'Publish to Blockchain'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DeviceSimulation;