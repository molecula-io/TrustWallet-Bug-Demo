// Type definitions for WalletConnect and Tron integration

export interface SignMessageResult {
    signature: string;
}

export interface SessionNamespace {
    accounts: string[];
    methods: string[];
    events: string[];
    chains?: string[];
}

export interface WalletConnectSession {
    topic: string;
    namespaces: {
        tron?: SessionNamespace;
        [key: string]: SessionNamespace | undefined;
    };
}

export interface TronSignMessageParams {
    address: string;
    message: string;
}

export interface WalletConnectRequest {
    method: string;
    params: TronSignMessageParams;
}

export interface ConnectResult {
    uri?: string;
    approval: () => Promise<WalletConnectSession>;
}

export interface RequiredNamespace {
    methods: string[];
    chains: string[];
    events: string[];
}

export interface ConnectParams {
    requiredNamespaces: {
        tron: RequiredNamespace;
        [key: string]: RequiredNamespace;
    };
}
