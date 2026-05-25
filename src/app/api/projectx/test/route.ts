import { NextResponse } from "next/server"

import { loginToProjectX } from "../../../../projectx/auth"

export async function GET() {
  try {
    const result = await loginToProjectX()

    return NextResponse.json({
      success: result.success === true,

      message:
        result.success === true
          ? "ProjectX connected successfully."
          : "ProjectX login failed.",

      errorCode: result.errorCode,
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,

        message:
          error instanceof Error
            ? error.message
            : "Unknown error",
      },
      {
        status: 500,
      }
    )
  }
}