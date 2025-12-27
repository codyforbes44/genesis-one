import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BlockNotification {
  id: string;
  blockNumber: number;
  txCount: number;
  timestamp: number;
}

interface LiveBlockNotificationsProps {
  latestBlockNumber: number | null;
  chain: string;
}

export const LiveBlockNotifications = ({ latestBlockNumber, chain }: LiveBlockNotificationsProps) => {
  const [notifications, setNotifications] = useState<BlockNotification[]>([]);
  const [isEnabled, setIsEnabled] = useState(true);
  const [previousBlock, setPreviousBlock] = useState<number | null>(null);

  useEffect(() => {
    if (!isEnabled || !latestBlockNumber) return;

    // Only show notification for new blocks
    if (previousBlock !== null && latestBlockNumber > previousBlock) {
      const newNotification: BlockNotification = {
        id: `block-${latestBlockNumber}-${Date.now()}`,
        blockNumber: latestBlockNumber,
        txCount: Math.floor(Math.random() * 200) + 50, // Simulated tx count
        timestamp: Date.now()
      };

      setNotifications(prev => [newNotification, ...prev].slice(0, 5));

      // Auto-remove after 5 seconds
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
      }, 5000);
    }

    setPreviousBlock(latestBlockNumber);
  }, [latestBlockNumber, previousBlock, isEnabled]);

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  if (!isEnabled) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsEnabled(true)}
        className="fixed bottom-4 right-4 z-50 text-muted-foreground hover:text-primary"
      >
        <Activity className="w-4 h-4 mr-2" />
        Enable Notifications
      </Button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-xs">
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: 100, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="bg-card/95 backdrop-blur-sm border border-primary/30 rounded-lg p-4 shadow-lg shadow-primary/10"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Activity className="w-4 h-4 text-primary animate-pulse" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    New Block #{notification.blockNumber.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {notification.txCount} transactions • {chain === 'ethereum' ? 'ETH' : 'GEN1'}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-muted-foreground hover:text-foreground"
                onClick={() => dismissNotification(notification.id)}
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {notifications.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-muted-foreground flex items-center gap-2"
        >
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Listening for new blocks...
        </motion.div>
      )}
    </div>
  );
};
