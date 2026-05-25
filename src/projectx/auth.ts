export async function loginToProjectX() {
    const username = process.env.PROJECTX_USERNAME
    const apiKey = process.env.PROJECTX_API_KEY
    const baseUrl = process.env.PROJECTX_BASE_URL
  
    if (!username || !apiKey || !baseUrl) {
      throw new Error(
        "Missing ProjectX environment variables"
      )
    }
  
    const response = await fetch(
      `${baseUrl}/api/Auth/loginKey`,
      {
        method: "POST",
        headers: {
          accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userName: username,
          apiKey: apiKey,
        }),
      }
    )
  
    const data = await response.json()
  
    return data
  }