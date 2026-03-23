const baseUrl = "https://api.github.com";

// ⚠️ Don't expose token in frontend (for learning it's okay)
const token = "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";

// 🔹 Generic fetch handler
async function fetchAPI(baseUrl, endpoint, token) {
  try {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        Accept: "application/json"
      }
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return data; // ✅ return data

  } catch (error) {
    console.error("Fetch Failed:", error);
    return null;
  }
}

// ✅ Call properly
export async function myData() {
  const response = await fetch("https://api.github.com/users/code-me-nik");
  const data = await response.json();
  return data;
}