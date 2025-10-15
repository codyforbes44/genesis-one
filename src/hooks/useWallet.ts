import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { toast } from 'sonner';

interface WalletState {
  address: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  chainId: number | null;
}

export const useWallet = () => {
  const [walletState, setWalletState] = useState<WalletState>({
    address: null,
    isConnected: false,
    isConnecting: false,
    chainId: null,
  });

  const checkIfWalletIsConnected = useCallback(async () => {
    try {
      if (!window.ethereum) return;

      const accounts = await window.ethereum.request({ method: 'eth_accounts' });
      
      if (accounts.length > 0) {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const network = await provider.getNetwork();
        
        setWalletState({
          address: accounts[0],
          isConnected: true,
          isConnecting: false,
          chainId: Number(network.chainId),
        });
      }
    } catch (error) {
      console.error('Error checking wallet connection:', error);
    }
  }, []);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      toast.error('MetaMask is not installed. Please install it to continue.');
      window.open('https://metamask.io/download/', '_blank');
      return null;
    }

    try {
      setWalletState(prev => ({ ...prev, isConnecting: true }));

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      const provider = new ethers.BrowserProvider(window.ethereum);
      const network = await provider.getNetwork();

      setWalletState({
        address: accounts[0],
        isConnected: true,
        isConnecting: false,
        chainId: Number(network.chainId),
      });

      toast.success('Wallet connected successfully');
      return accounts[0];
    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      toast.error(error.message || 'Failed to connect wallet');
      setWalletState(prev => ({ ...prev, isConnecting: false }));
      return null;
    }
  }, []);

  const disconnectWallet = useCallback(() => {
    setWalletState({
      address: null,
      isConnected: false,
      isConnecting: false,
      chainId: null,
    });
    toast.success('Wallet disconnected');
  }, []);

  const signMessage = useCallback(async (message: string) => {
    if (!window.ethereum || !walletState.address) {
      toast.error('Please connect your wallet first');
      return null;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const signature = await signer.signMessage(message);
      return signature;
    } catch (error: any) {
      console.error('Error signing message:', error);
      toast.error(error.message || 'Failed to sign message');
      return null;
    }
  }, [walletState.address]);

  useEffect(() => {
    checkIfWalletIsConnected();

    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else {
          checkIfWalletIsConnected();
        }
      });

      window.ethereum.on('chainChanged', () => {
        checkIfWalletIsConnected();
      });
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeAllListeners('accountsChanged');
        window.ethereum.removeAllListeners('chainChanged');
      }
    };
  }, [checkIfWalletIsConnected, disconnectWallet]);

  return {
    ...walletState,
    connectWallet,
    disconnectWallet,
    signMessage,
  };
};

declare global {
  interface Window {
    ethereum?: any;
  }
}
