"use client";

import {
  useWallet,
  isInstallRequired,
  isInstalledOrLoadable,
  type AdapterNotDetectedWallet,
  type AdapterWallet,
} from "@aptos-labs/wallet-adapter-react";
import { Button, Text } from "@chakra-ui/react";

type AnyAptosWallet = AdapterWallet | AdapterNotDetectedWallet;

export const WalletButtons = () => {
  const { wallets, notDetectedWallets, connected, disconnect, isLoading } =
    useWallet();

  if (connected) {
    return <Button onClick={disconnect}>Disconnect</Button>;
  }

  const wallet = wallets[0] ?? notDetectedWallets[0];

  if (isLoading || !wallet) {
    return <Text>Loading...</Text>;
  }

  return <WalletView wallet={wallet} />;
};

const WalletView = ({ wallet }: { wallet: AnyAptosWallet }) => {
  const { connect } = useWallet();
  const isWalletReady = isInstalledOrLoadable(wallet);

  const onWalletConnectRequest = async (walletName: string) => {
    try {
      connect(walletName);
    } catch (error) {
      console.warn(error);
      window.alert("Failed to connect wallet");
    }
  };

  if (isInstallRequired(wallet)) {
    return (
      <Button
        as="a"
        href={wallet.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Install {wallet.name}
      </Button>
    );
  }

  return (
    <Button
      isDisabled={!isWalletReady}
      onClick={() => onWalletConnectRequest(wallet.name)}
    >
      Connect Wallet
    </Button>
  );
};
