
import { useEffect, useState } from 'react'

export default function useLocalData(source) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    setLoading(true)
    setError('')

    Promise.resolve()
      .then(() => {
        if (!Array.isArray(source)) {
          throw new Error('Invalid data format')
        }

        if (active) {
          setData(source)
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Unable to load data')
          setData([])
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [source])

  return { data, loading, error }
}
