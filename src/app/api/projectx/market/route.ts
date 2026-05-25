import { NextResponse } from "next/server"

import { loginToProjectX } from "../../../../projectx/auth"

export async function GET() {
  try {
    const auth = await loginToProjectX()

    if (!auth.success || !auth.token) {
      return NextResponse.json(
        {
          success: false,
          message: "ProjectX login failed.",
          errorCode: auth.errorCode,
        },
        { status: 500 }
      )
    }

    const baseUrl = process.env.PROJECTX_BASE_URL

    if (!baseUrl) {
      throw new Error("Missing PROJECTX_BASE_URL")
    }

    const response = await fetch(`${baseUrl}/api/Contract/search`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${auth.token}`,
      },
      body: JSON.stringify({
        live: false,
        searchText: "MGC",
      }),
    })

    const data = await response.json()

    return NextResponse.json({
      success: true,
      message: "MGC contract search complete.",
      contracts: data.contracts ?? [],
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Unknown market data error.",
      },
      { status: 500 }
    )
  }
}