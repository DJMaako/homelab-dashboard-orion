const API_URL = "/api";

export async function getBackendHealth() {
  try {
    const response = await fetch(`${API_URL}/health`);

    if (!response.ok) {
      throw new Error("Backend request failed");
    }

    return await response.json();
  } catch (error) {
    console.error("API connection error:", error);
    throw error;
  }
}
