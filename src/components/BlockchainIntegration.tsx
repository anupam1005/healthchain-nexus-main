import { useState, useEffect } from "react";
import { Shield, Link, Database, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Transaction {
  id: string;
  type: 'data_publish' | 'data_purchase' | 'device_register' | 'access_grant';
  from: string;
  to: string;
  value?: number;
  currency?: string;
  timestamp: Date;
  status: 'pending' | 'confirmed' | 'failed';
  blockHash: string;
  gasUsed: number;
  dataType?: string;
}

interface SmartContract {
  address: string;
  name: string;
  description: string;
  deployedAt: Date;
  transactions: number;
  status: 'active' | 'paused' | 'upgrading';
}

const BlockchainIntegration = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'data_publish',
      from: '0x742d...5EaF',
      to: '0x8ba1...28A6',
      timestamp: new Date(Date.now() - 300000),
      status: 'confirmed',
      blockHash: '0x4a2b8c...9d7e',
      gasUsed: 45000,
      dataType: 'Heart Rate'
    },
    {
      id: '2',
      type: 'data_purchase',
      from: '0x1a2b...7c8d',
      to: '0x742d...5EaF',
      value: 2.5,
      currency: 'ETH',
      timestamp: new Date(Date.now() - 600000),
      status: 'confirmed',
      blockHash: '0x7f3e2a...6b9c',
      gasUsed: 67000,
      dataType: 'Cardiovascular Dataset'
    },
    {
      id: '3',
      type: 'device_register',
      from: '0x9e4f...2b1a',
      to: '0x0000...0000',
      timestamp: new Date(Date.now() - 120000),
      status: 'pending',
      blockHash: '0x000000...0000',
      gasUsed: 0,
      dataType: 'Glucose Monitor'
    }
  ]);

  const [contracts] = useState<SmartContract[]>([
    {
      address: '0x8ba1f109...28A6',
      name: 'HealthDataRegistry',
      description: 'Main contract for device registration and data publishing',
      deployedAt: new Date('2024-01-15'),
      transactions: 12847,
      status: 'active'
    },
    {
      address: '0x4f7e9c2b...9d3a',
      name: 'DataMarketplace',
      description: 'Handles data transactions and access permissions',
      deployedAt: new Date('2024-01-20'),
      transactions: 8932,
      status: 'active'
    },
    {
      address: '0x1c6b8e4f...7a2d',
      name: 'PrivacyController',
      description: 'Manages data anonymization and privacy settings',
      deployedAt: new Date('2024-02-01'),
      transactions: 5461,
      status: 'upgrading'
    }
  ]);

  const [networkStats] = useState({
    blockHeight: 18742156,
    gasPrice: 25,
    networkLoad: 78,
    avgBlockTime: 12.3
  });

  // Simulate new transactions
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        const newTransaction: Transaction = {
          id: (transactions.length + 1).toString(),
          type: ['data_publish', 'data_purchase', 'access_grant'][Math.floor(Math.random() * 3)] as any,
          from: `0x${Math.random().toString(16).substr(2, 4)}...${Math.random().toString(16).substr(2, 4)}`,
          to: `0x${Math.random().toString(16).substr(2, 4)}...${Math.random().toString(16).substr(2, 4)}`,
          value: Math.random() > 0.5 ? Math.round(Math.random() * 5 * 100) / 100 : undefined,
          currency: 'ETH',
          timestamp: new Date(),
          status: 'pending',
          blockHash: '0x000000...0000',
          gasUsed: 0,
          dataType: ['Heart Rate', 'Blood Pressure', 'Temperature', 'Glucose'][Math.floor(Math.random() * 4)]
        };
        
        setTransactions(prev => [newTransaction, ...prev.slice(0, 9)]);
        
        // Confirm pending transactions
        setTimeout(() => {
          setTransactions(prev => prev.map(tx => 
            tx.id === newTransaction.id 
              ? { 
                  ...tx, 
                  status: 'confirmed' as const, 
                  blockHash: `0x${Math.random().toString(16).substr(2, 6)}...${Math.random().toString(16).substr(2, 4)}`,
                  gasUsed: Math.floor(Math.random() * 50000) + 21000
                }
              : tx
          ));
        }, 3000);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, [transactions.length]);

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'data_publish': return Database;
      case 'data_purchase': return Link;
      case 'device_register': return Shield;
      case 'access_grant': return CheckCircle;
      default: return AlertCircle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-success';
      case 'pending': return 'text-warning';
      case 'failed': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const getContractStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success/10 text-success border-success/20';
      case 'paused': return 'bg-warning/10 text-warning border-warning/20';
      case 'upgrading': return 'bg-accent/10 text-accent border-accent/20';
      default: return 'bg-muted';
    }
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Blockchain Integration</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transparent, secure, and decentralized health data transactions powered by smart contracts
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Network Stats */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="p-2 bg-gradient-primary rounded-lg">
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <span>Network Status</span>
              </CardTitle>
              <CardDescription>Real-time blockchain metrics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Block Height</span>
                  <span className="font-mono text-sm">{networkStats.blockHeight.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Gas Price</span>
                  <span className="font-mono text-sm">{networkStats.gasPrice} Gwei</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Avg Block Time</span>
                  <span className="font-mono text-sm">{networkStats.avgBlockTime}s</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Network Load</span>
                  <span>{networkStats.networkLoad}%</span>
                </div>
                <Progress value={networkStats.networkLoad} className="h-2" />
              </div>

              <div className="pt-4 border-t">
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span className="text-success font-medium">Network Online</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="p-2 bg-gradient-medical rounded-lg">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <span>Recent Transactions</span>
              </CardTitle>
              <CardDescription>Latest blockchain activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {transactions.slice(0, 5).map((tx) => {
                  const IconComponent = getTransactionIcon(tx.type);
                  return (
                    <div key={tx.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="p-2 bg-muted rounded-lg">
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-sm capitalize">
                            {tx.type.replace('_', ' ')}
                          </span>
                          {tx.dataType && (
                            <Badge variant="secondary" className="text-xs">
                              {tx.dataType}
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground font-mono">
                          {tx.from} → {tx.to}
                        </div>
                      </div>
                      <div className="text-right">
                        {tx.value && (
                          <div className="text-sm font-medium">
                            {tx.value} {tx.currency}
                          </div>
                        )}
                        <div className={`text-xs ${getStatusColor(tx.status)} capitalize`}>
                          {tx.status}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Smart Contracts */}
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="p-2 bg-gradient-accent rounded-lg">
                  <Database className="h-5 w-5 text-white" />
                </div>
                <span>Smart Contracts</span>
              </CardTitle>
              <CardDescription>Deployed contracts managing the platform</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                {contracts.map((contract) => (
                  <div key={contract.address} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{contract.name}</h4>
                        <p className="text-sm text-muted-foreground">{contract.description}</p>
                      </div>
                      <Badge className={getContractStatusColor(contract.status)}>
                        {contract.status}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Address</span>
                        <span className="font-mono text-xs">{contract.address}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Transactions</span>
                        <span className="font-medium">{contract.transactions.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Deployed</span>
                        <span>{contract.deployedAt.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BlockchainIntegration;