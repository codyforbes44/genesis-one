import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Terminal, Download, Play, CheckCircle } from 'lucide-react';

interface NodeSetupModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const steps = [
  {
    number: 1,
    title: 'Install Dependencies',
    description: 'Ensure you have Rust and Substrate prerequisites installed.',
    code: 'curl --proto "=https" --tlsv1.2 -sSf https://sh.rustup.rs | sh',
  },
  {
    number: 2,
    title: 'Clone the Repository',
    description: 'Download the Genesis One node software from GitHub.',
    code: 'git clone https://github.com/genesis-one/node.git\ncd node',
  },
  {
    number: 3,
    title: 'Build the Node',
    description: 'Compile the node binary with optimizations enabled.',
    code: 'cargo build --release',
  },
  {
    number: 4,
    title: 'Run Your Node',
    description: 'Start syncing with the Genesis One network.',
    code: './target/release/genesis-one --chain mainnet --name "MyNode"',
  },
];

export const NodeSetupModal = ({ open, onOpenChange }: NodeSetupModalProps) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Terminal className="text-primary" size={28} />
            Run a Genesis One Node
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Follow these steps to set up your own node and join the network.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="border border-border rounded-lg p-4 bg-muted/30"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 font-mono font-bold">
                  {step.number}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1">
                    {step.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    {step.description}
                  </p>
                  <div className="relative">
                    <pre className="bg-background p-3 rounded-md text-sm font-mono text-foreground overflow-x-auto">
                      {step.code}
                    </pre>
                    <button
                      onClick={() => copyToClipboard(step.code)}
                      className="absolute top-2 right-2 text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Wallet Connect Placeholder */}
          <div className="border border-dashed border-border rounded-lg p-6 text-center bg-muted/10">
            <h4 className="font-semibold text-foreground mb-2">
              Connect Your Wallet (Coming Soon)
            </h4>
            <p className="text-sm text-muted-foreground mb-4">
              Register your node with your wallet to earn mining rewards.
            </p>
            <Button variant="outline" disabled className="gap-2">
              <CheckCircle size={16} />
              Wallet Connect
            </Button>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
              onClick={() => window.open('https://github.com/genesis-one/node', '_blank')}
            >
              <Download size={16} />
              Download from GitHub
            </Button>
            <Button
              variant="outline"
              className="flex-1 gap-2"
              onClick={() => onOpenChange(false)}
            >
              <Play size={16} />
              Full Documentation
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
