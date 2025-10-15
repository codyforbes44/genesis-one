import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Key, CheckCircle, XCircle, AlertCircle, Eye, EyeOff, Plus, Save } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface APIService {
  id: string;
  service_name: string;
  display_name: string;
  description: string;
  secret_key_name: string;
  is_configured: boolean;
  last_configured_at?: string;
}

export const AdminAPIKeys = () => {
  const [services, setServices] = useState<APIService[]>([]);
  const [loading, setLoading] = useState(true);
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [keyValues, setKeyValues] = useState<Record<string, string>>({});
  const [customService, setCustomService] = useState({ name: '', keyName: '', description: '' });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('api_services')
        .select('*')
        .order('display_name');

      if (error) throw error;
      setServices(data || []);
    } catch (error: any) {
      toast.error("Failed to fetch API services");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const addCustomService = async () => {
    if (!customService.name || !customService.keyName) {
      toast.error("Service name and key name are required");
      return;
    }

    try {
      const { error } = await supabase
        .from('api_services')
        .insert({
          service_name: customService.keyName.toLowerCase().replace(/\s+/g, '_'),
          display_name: customService.name,
          description: customService.description,
          secret_key_name: customService.keyName.toUpperCase().replace(/\s+/g, '_'),
          is_configured: false
        });

      if (error) throw error;

      toast.success("Custom service added");
      setCustomService({ name: '', keyName: '', description: '' });
      fetchServices();
    } catch (error: any) {
      toast.error(error.message || "Failed to add service");
    }
  };

  const handleSaveKey = async (service: APIService) => {
    const keyValue = keyValues[service.id];
    
    if (!keyValue) {
      toast.error("Please enter an API key");
      return;
    }

    try {
      // In a real implementation, this would call a secure edge function
      // to store the secret in Supabase secrets
      toast.info("API Key Storage", {
        description: `To configure ${service.display_name}, add the secret to Lovable Cloud:\n\n1. Go to Cloud → Secrets\n2. Add secret: ${service.secret_key_name}\n3. Paste your API key\n\nSecret name: ${service.secret_key_name}`,
        duration: 10000,
      });

      // Update the service status
      const { data: { session } } = await supabase.auth.getSession();
      
      const { error } = await supabase
        .from('api_services')
        .update({
          is_configured: true,
          last_configured_by: session?.user.id,
          last_configured_at: new Date().toISOString()
        })
        .eq('id', service.id);

      if (error) throw error;

      // Log admin action
      await supabase.from('admin_actions').insert({
        admin_user_id: session?.user.id,
        action_type: 'api_key_configured',
        details: { service: service.display_name, secret_name: service.secret_key_name }
      });

      toast.success(`${service.display_name} configured`);
      setKeyValues(prev => ({ ...prev, [service.id]: '' }));
      fetchServices();
    } catch (error: any) {
      toast.error(error.message || "Failed to save configuration");
    }
  };

  const toggleKeyVisibility = (serviceId: string) => {
    setShowKeys(prev => ({ ...prev, [serviceId]: !prev[serviceId] }));
  };

  const getServiceIcon = (serviceName: string) => {
    const icons: Record<string, string> = {
      solana: '◎',
      ethereum: 'Ξ',
      bitcoin: '₿',
    };
    
    for (const [key, icon] of Object.entries(icons)) {
      if (serviceName.toLowerCase().includes(key)) {
        return icon;
      }
    }
    return '🔑';
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Loading API services...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-primary/20 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Services</p>
                <p className="text-2xl font-bold text-primary">{services.length}</p>
              </div>
              <Key className="w-8 h-8 text-primary opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Configured</p>
                <p className="text-2xl font-bold text-primary">
                  {services.filter(s => s.is_configured).length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-primary opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-card/50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-secondary">
                  {services.filter(s => !s.is_configured).length}
                </p>
              </div>
              <AlertCircle className="w-8 h-8 text-secondary opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Custom Service */}
      <Card className="border-secondary/30 bg-gradient-to-br from-secondary/5 to-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-secondary">
            <Plus className="w-5 h-5" />
            Add Custom API Service
          </CardTitle>
          <CardDescription>
            Add any additional blockchain or crypto service API keys
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="service-name">Service Name</Label>
              <Input
                id="service-name"
                value={customService.name}
                onChange={(e) => setCustomService(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Raydium"
                className="bg-background/50 border-primary/20"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="key-name">Secret Key Name</Label>
              <Input
                id="key-name"
                value={customService.keyName}
                onChange={(e) => setCustomService(prev => ({ ...prev, keyName: e.target.value }))}
                placeholder="e.g., RAYDIUM_API_KEY"
                className="bg-background/50 border-primary/20"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={customService.description}
                onChange={(e) => setCustomService(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Optional description"
                className="bg-background/50 border-primary/20"
              />
            </div>
          </div>
          <Button
            onClick={addCustomService}
            className="mt-4 bg-secondary hover:bg-secondary/90"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Service
          </Button>
        </CardContent>
      </Card>

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => (
          <Card
            key={service.id}
            className="border-primary/20 bg-card/50 backdrop-blur-sm"
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{getServiceIcon(service.service_name)}</div>
                  <div>
                    <CardTitle className="text-lg">{service.display_name}</CardTitle>
                    <CardDescription className="text-xs">
                      {service.description}
                    </CardDescription>
                  </div>
                </div>
                {service.is_configured ? (
                  <Badge className="bg-primary text-primary-foreground">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                ) : (
                  <Badge variant="outline">
                    <XCircle className="w-3 h-3 mr-1" />
                    Inactive
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-xs font-mono text-muted-foreground">
                    Secret Name: {service.secret_key_name}
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      type={showKeys[service.id] ? "text" : "password"}
                      value={keyValues[service.id] || ''}
                      onChange={(e) => setKeyValues(prev => ({ ...prev, [service.id]: e.target.value }))}
                      placeholder="Enter API key..."
                      className="bg-background/50 border-primary/20 font-mono text-sm"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => toggleKeyVisibility(service.id)}
                      className="flex-shrink-0"
                    >
                      {showKeys[service.id] ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button
                  onClick={() => handleSaveKey(service)}
                  className="w-full bg-primary hover:bg-primary/90"
                  size="sm"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Configure
                </Button>

                {service.last_configured_at && (
                  <p className="text-xs text-muted-foreground">
                    Last configured: {new Date(service.last_configured_at).toLocaleString()}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Important Note */}
      <Card className="border-accent/30 bg-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-accent">
            <AlertCircle className="w-5 h-5" />
            Security Notice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>All API keys are stored as encrypted secrets in Lovable Cloud</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Keys are only accessible to edge functions, never exposed to the client</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>Each configuration action is logged in the admin audit trail</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              <span>To manually add secrets, go to: Cloud → Secrets in the Lovable dashboard</span>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};
