import {useState, useEffect} from 'react';

/**
 * @param url The url in which the data can be accessed.
 * @return An object consisting of: The data, pending flag, and error (null if none occurred).
 */
function useFetch(url) {
    const [data, setData] = useState(null);
    const [isPending, setIsPending] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {

            // Add authorization header to every useFetch request.
            // Any route that uses the authorization header needs it.
            // Any route that DOES NOT use the authorization header will be left unchanged.
            const token = localStorage.getItem('accessToken');
            try {
                const res = await fetch(url, {
                    headers: {
                        'Content-Type': 'application/json',
                        ...(token ? { Authorization: `Bearer ${token}` } : {})
                    }
                });
                if (!res.ok) {
                    const body = await res.json().catch(() => ({}));
                    throw new Error(body.error || `Fetch failed: ${res.status}`);
                }

                const dat = await res.json();
                setData(dat);
                setIsPending(false);
                setError(null);
            } catch (e) {
                console.log(e.message);
                setError(e);
                setIsPending(false);
            }
        }
        fetchData();
    }, [url]);
    return {data, isPending, error};
}
export default useFetch;