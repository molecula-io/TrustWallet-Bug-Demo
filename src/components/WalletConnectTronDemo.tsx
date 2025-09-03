import React, { useState, useCallback } from 'react';
import { WalletConnectModal } from '@walletconnect/modal';
import UniversalProvider from '@walletconnect/universal-provider';
import { TronWeb } from 'tronweb';
import type {
    SignMessageResult,
    WalletConnectSession,
    ConnectResult,
    ConnectParams,
    WalletConnectRequest,
} from '../types/walletconnect';

// WalletConnect configuration (using production project ID)
// This project ID is used for testing purposes only
// was taken from the https://react-app.walletconnect.com/
export const wcProjectId = 'e899c82be21d4acca2c8aec45e893598';

/**
 * Minimal WalletConnect demo component for Tron message signing
 * This component demonstrates:
 * 1. WalletConnect modal integration
 * 2. Tron message signing with 'Hello World'
 * 3. Address recovery from signature verification
 */
export default function WalletConnectTronDemo(): JSX.Element {
    const [isConnecting, setIsConnecting] = useState<boolean>(false);
    const [connectedAddress, setConnectedAddress] = useState<string | null>(null);
    const [signatureResult, setSignatureResult] = useState<string | null>(null);
    const [recoveredAddress, setRecoveredAddress] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Tron chain ID for mainnet
    const tronChainId = 'tron:0x2b6653dc';

    // TronWeb instance for message verification
    const tronWeb = new TronWeb({
        fullHost: 'https://api.trongrid.io',
    });

    const modal = React.useMemo(() => new WalletConnectModal({
        projectId: wcProjectId,
        chains: [tronChainId],
        themeVariables: {
            '--wcm-z-index': '16777271',
        },
    }), [tronChainId]);

    const connectWallet = useCallback(async (): Promise<void> => {
        try {
            setIsConnecting(true);
            setError(null);

            // Step 1: Initialize UniversalProvider
            console.log('Initializing UniversalProvider...');
            const universalProvider = await UniversalProvider.init({
                projectId: wcProjectId,
                metadata: {
                    name: 'WalletConnect Tron Demo',
                    description: 'Demo app for WalletConnect Tron integration',
                    url: 'https://example.com',
                    icons: ['https://example.com/icon.jpg'],
                },
            });

            // Step 2: Create WalletConnect modal
            console.log('Creating WalletConnect modal...');
            

            // Step 3: Connect to wallet
            console.log('Connecting to wallet...');
            const connectParams: ConnectParams = {
                requiredNamespaces: {
                    tron: {
                        methods: ['tron_signMessage', 'tron_signTransaction'],
                        chains: [tronChainId],
                        events: ['accountsChanged', 'chainChanged'],
                    },
                },
            };
            const { uri, approval } = (await universalProvider.client.connect(
                connectParams,
            )) as ConnectResult;

            // Step 4: Open modal if URI is available
            if (uri) {
                console.log('Opening WalletConnect modal...');
                await modal.openModal({ uri });
            }

            // Step 5: Wait for approval
            console.log('Waiting for wallet approval...');
            const session = (await approval()) as WalletConnectSession;

            // Step 6: Close modal after successful connection
            modal.closeModal();

            // Step 7: Extract connected address
            const tronAccounts = session.namespaces.tron?.accounts || [];
            if (tronAccounts.length === 0) {
                throw new Error('No Tron accounts found in session');
            }

            // Extract address from account string (format: "tron:0x2b6653dc:Txxxxxxxxxxxxxxxxxxxxxxxxxxxxx")
            const accountString = tronAccounts[0];
            const address = accountString?.split(':')[2];

            if (!address) {
                throw new Error('Failed to extract address from session');
            }

            console.log('Connected to address:', address);
            setConnectedAddress(address);

            // Step 8: Sign message 'Hello World'
            console.log('Signing message "Hello World"...');
            const message = 'Hello World';
            const walletConnectRequest: WalletConnectRequest = {
                method: 'tron_signMessage',
                params: {
                    address,
                    message,
                },
            };
            const signResult = (await universalProvider.client.request({
                topic: session.topic,
                chainId: tronChainId,
                request: walletConnectRequest,
            })) as SignMessageResult;

            console.log('Message signed successfully:', signResult.signature);
            setSignatureResult(signResult.signature);

            // Step 9: Recover address from signature using TronWeb
            console.log('Recovering address from signature...');
            const recovered = await tronWeb.trx.verifyMessageV2(message, signResult.signature);

            console.log('Original address:', address);
            console.log('Recovered address:', recovered);
            console.log('Addresses match:', address === recovered);

            setRecoveredAddress(recovered);
        } catch (err) {
            // close modal
            modal?.closeModal();
            console.error('WalletConnect error:', err);
            setError(err instanceof Error ? err.message : 'Unknown error occurred');
        } finally {
            setIsConnecting(false);
        }
    }, [tronWeb.trx, modal]);

    const resetDemo = useCallback((): void => {
        setConnectedAddress(null);
        setSignatureResult(null);
        setRecoveredAddress(null);
        setError(null);
    }, []);

    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">WalletConnect Tron Demo</h1>

            {/* Connect Button */}
            {!connectedAddress && (
                <button
                    onClick={connectWallet}
                    type="button"
                    disabled={isConnecting}
                    className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-medium"
                >
                    {isConnecting ? 'Connecting...' : 'Connect WalletConnect'}
                </button>
            )}

            {/* Error Display */}
            {error && (
                <div className="mt-4 p-4 bg-red-100 border border-red-300 rounded-lg">
                    <h3 className="font-semibold text-red-800">Error:</h3>
                    <p className="text-red-700">{error}</p>
                </div>
            )}

            {/* Results Display */}
            {connectedAddress && (
                <div className="mt-6 space-y-4">
                    <div className="p-4 bg-green-100 border border-green-300 rounded-lg">
                        <h3 className="font-semibold text-green-800">✅ Wallet Connected</h3>
                        <p className="text-green-700">
                            <strong>Address:</strong> {connectedAddress}
                        </p>
                    </div>

                    {signatureResult && (
                        <div className="p-4 bg-blue-100 border border-blue-300 rounded-lg">
                            <h3 className="font-semibold text-blue-800">✅ Message Signed</h3>
                            <p className="text-blue-700">
                                <strong>Message:</strong> "Hello World"
                            </p>
                            <p className="text-blue-700 break-all">
                                <strong>Signature:</strong> {signatureResult}
                            </p>
                        </div>
                    )}

                    {recoveredAddress && (
                        <div
                            className={`p-4 border rounded-lg ${
                                connectedAddress === recoveredAddress
                                    ? 'bg-green-100 border-green-300'
                                    : 'bg-red-100 border-red-300'
                            }`}
                        >
                            <h3
                                className={`font-semibold ${
                                    connectedAddress === recoveredAddress
                                        ? 'text-green-800'
                                        : 'text-red-800'
                                }`}
                            >
                                {connectedAddress === recoveredAddress ? '✅' : '❌'} Address
                                Verification
                            </h3>
                            <p
                                className={
                                    connectedAddress === recoveredAddress
                                        ? 'text-green-700'
                                        : 'text-red-700'
                                }
                            >
                                <strong>Original:</strong> {connectedAddress}
                            </p>
                            <p
                                className={
                                    connectedAddress === recoveredAddress
                                        ? 'text-green-700'
                                        : 'text-red-700'
                                }
                            >
                                <strong>Recovered:</strong> {recoveredAddress}
                            </p>
                            <p
                                className={
                                    connectedAddress === recoveredAddress
                                        ? 'text-green-700'
                                        : 'text-red-700'
                                }
                            >
                                <strong>Match:</strong>{' '}
                                {connectedAddress === recoveredAddress ? 'Yes' : 'No'}
                            </p>
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={resetDemo}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
                    >
                        Reset Demo
                    </button>
                </div>
            )}

            {/* Instructions */}
            <div className="mt-8 p-4 bg-gray-100 border border-gray-300 rounded-lg">
                <h3 className="font-semibold text-gray-800">Demo Flow:</h3>
                <ol className="list-decimal list-inside text-gray-700 space-y-1 mt-2">
                    <li>Click "Connect WalletConnect" button</li>
                    <li>WalletConnect modal opens with QR code</li>
                    <li>Scan QR code with compatible Tron wallet</li>
                    <li>Approve connection in your wallet</li>
                    <li>Automatically signs "Hello World" message</li>
                    <li>Recovers address from signature using TronWeb</li>
                    <li>Compares original and recovered addresses</li>
                </ol>
            </div>
        </div>
    );
}
