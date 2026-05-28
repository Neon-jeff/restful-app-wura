import { useEffect, useState } from "react"

export function useCustomFetch<T>(fetchFunction: () => Promise<T>, deps?: any) {
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        console.log("Fetching data...")
        fetchFunction()
            .then((response) => {
                console.log("Data fetched successfully:", response)
                setData(response)
                setLoading(false)
            })
            .catch((err) => {
                setError(err.message || "An error occurred")
                setLoading(false)
            })
    }, [deps])

    return { data, loading, error }

}