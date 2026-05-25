import { NextResponse } from "next/server"

import { loginToProjectX } from "../../../projectx/auth"

type ProjectXBar = {
  t: string
  o: number
  h: number
  l: number
  c: number
  v: number
}

export async function GET() {
  try {
    const auth = await loginToProjectX()

    if (!auth.success || !auth.token) {
      return NextResponse.json(
        {
          success: false,
          message: "ProjectX login failed.",
        },
        { status: 500 }
      )
    }

    const baseUrl = process.env.PROJECTX_BASE_URL

    if (!baseUrl) {
      throw new Error("Missing PROJECTX_BASE_URL")
    }

    const endTime = new Date()

    const startTime = new Date(
      endTime.getTime() - 7 * 24 * 60 * 60 * 1000
    )

    const response = await fetch(
      `${baseUrl}/api/History/retrieveBars`,
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.token}`,
        },
        body: JSON.stringify({
          contractId: "CON.F.US.MGC.M26",
          live: false,
          startTime: startTime.toISOString(),
          endTime: endTime.toISOString(),
          unit: 2,
          unitNumber: 5,
          limit: 100,
          includePartialBar: false,
        }),
      }
    )

    const data = await response.json()

    const bars = (data.bars ?? []) as ProjectXBar[]

    const candles = bars
      .slice()
      .reverse()
      .map((bar) => ({
        time: bar.t,
        open: bar.o,
        high: bar.h,
        low: bar.l,
        close: bar.c,
        volume: bar.v,
      }))

    return NextResponse.json({
      success: true,
      symbol: "MGC",
      timeframe: "5m",
      candleCount: candles.length,
      candles,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unknown chart route error.",
      },
      { status: 500 }
    )
  }
}