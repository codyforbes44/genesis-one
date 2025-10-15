import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Send, Plus, X } from "lucide-react";
import { toast } from "sonner";

interface MultiSenderProps {
  userId: string;
}

export const MultiSender = ({ userId }: MultiSenderProps) => {
  const [recipients, setRecipients] = useState([{ address: "", amount: "" }]);
  const [bulkData, setBulkData] = useState("");

  const addRecipient = () => {
    setRecipients([...recipients, { address: "", amount: "" }]);
  };

  const removeRecipient = (index: number) => {
    setRecipients(recipients.filter((_, i) => i !== index));
  };

  const updateRecipient = (index: number, field: "address" | "amount", value: string) => {
    const updated = [...recipients];
    updated[index][field] = value;
    setRecipients(updated);
  };

  const handleBulkImport = () => {
    try {
      const lines = bulkData.split("\n").filter(line => line.trim());
      const parsed = lines.map(line => {
        const [address, amount] = line.split(",").map(s => s.trim());
        return { address, amount };
      });
      setRecipients(parsed);
      toast.success(`Imported ${parsed.length} recipients`);
      setBulkData("");
    } catch (error) {
      toast.error("Invalid format. Use: address, amount per line");
    }
  };

  const handleSend = () => {
    const valid = recipients.every(r => r.address && r.amount);
    if (!valid) {
      toast.error("Please fill in all recipient addresses and amounts");
      return;
    }
    toast.info("Multi-send functionality requires wallet connection");
  };

  const totalAmount = recipients.reduce((sum, r) => sum + (parseFloat(r.amount) || 0), 0);

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <h3 className="font-semibold mb-4">Bulk Import (CSV Format)</h3>
        <div className="space-y-4">
          <Textarea
            placeholder="address1, amount1&#10;address2, amount2&#10;address3, amount3"
            value={bulkData}
            onChange={(e) => setBulkData(e.target.value)}
            rows={4}
          />
          <Button onClick={handleBulkImport} variant="outline" className="w-full">
            Import Recipients
          </Button>
        </div>
      </Card>

      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Recipients</h3>
          <Button onClick={addRecipient} size="sm" variant="outline">
            <Plus className="w-4 h-4 mr-2" />
            Add
          </Button>
        </div>

        <div className="space-y-4">
          {recipients.map((recipient, index) => (
            <div key={index} className="flex gap-2 items-start">
              <div className="flex-1 space-y-2">
                <Label className="text-xs">Address</Label>
                <Input
                  placeholder="Recipient address"
                  value={recipient.address}
                  onChange={(e) => updateRecipient(index, "address", e.target.value)}
                />
              </div>
              <div className="w-32 space-y-2">
                <Label className="text-xs">Amount</Label>
                <Input
                  type="number"
                  placeholder="0.0"
                  value={recipient.amount}
                  onChange={(e) => updateRecipient(index, "amount", e.target.value)}
                />
              </div>
              {recipients.length > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeRecipient(index)}
                  className="mt-7"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20">
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Recipients:</span>
            <span className="font-semibold">{recipients.length}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Amount:</span>
            <span className="font-semibold">{totalAmount.toFixed(4)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Est. Network Fee:</span>
            <span className="font-semibold">~${(recipients.length * 0.0001).toFixed(4)}</span>
          </div>
          <Button className="w-full" size="lg" onClick={handleSend}>
            <Send className="w-4 h-4 mr-2" />
            Send to {recipients.length} Recipient{recipients.length > 1 ? "s" : ""}
          </Button>
        </div>
      </Card>
    </div>
  );
};
