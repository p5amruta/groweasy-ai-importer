export async function uploadCSV(file: File) {
  const formData = new FormData();

  formData.append("file", file);

  const API_URL =
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:5000";

  const response = await fetch(`${API_URL}/api/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to process CSV");
  }

  return response.json();
}