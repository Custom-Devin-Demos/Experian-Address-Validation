export interface RequestInstance {
    options: {
        token: string;
    };
    events: {
        trigger: (event: string, data?: unknown) => void;
    };
    searchSpinner?: {
        hide: () => void;
    };
}
export default class Request {
    instance: RequestInstance;
    constructor(instance: RequestInstance);
    currentRequest: XMLHttpRequest;
    send(authUrl: string, url: string, method: 'GET' | 'POST', callback: (data: object) => void, data?: string, headers?: {
        key: string;
        value: string | boolean;
    }[]): void;
    getCookie(name: string): string | null;
}
