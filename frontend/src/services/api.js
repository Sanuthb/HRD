const API_BASE = "http://localhost:5000/api";

export async function submitVideo(formData, type) {
  const res = await fetch(`${API_BASE}/video/${type}`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}
