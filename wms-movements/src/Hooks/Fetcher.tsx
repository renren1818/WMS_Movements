import axios from 'axios';

export function useFetcher() {
    const fetcher = axios.create({
        baseURL: import.meta.env.VITE_API_ENDPOINT
    });

    fetcher.interceptors.request.use(async (request) => {

        return request;

    });

    fetcher.interceptors.response.use(response => response, async error => {

        return Promise.reject(error);

    });

    async function GET(endpoint: string) {
        return fetcher.get(endpoint);
    }

    async function POST(endpoint: string, data: any) {
        return fetcher.post(endpoint, data)
    }

    async function PATCH(endpoint: string, data: any) {
        return fetcher.patch(endpoint, data)
    }

    async function PUT(endpoint: string, data: any) {
        return fetcher.put(endpoint, data)
    }

    return {
        GET,
        POST,
        PATCH,
        PUT
    }

}
