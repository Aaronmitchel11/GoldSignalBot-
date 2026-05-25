"use client"

import { useEffect, useState } from "react"

export type Candle = {
  time: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export function useChartData() {
  const [candles, setCandles] = useState<Candle[]>([])

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch("/api/chart")

        const data = await response.json()

        setCandles(data.candles ?? [])
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    loadData()

    const interval = setInterval(
      loadData,
      10000
    )

    return () => clearInterval(interval)
  }, [])

  return {
    candles,
    loading,
  }
}