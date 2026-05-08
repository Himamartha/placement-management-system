const BASE_URL = "http://localhost:8080/api";

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }
  return data;
}

export const api = {
  register: (payload) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  login: (payload) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  addStudent: (payload) =>
    request("/students", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  searchStudents: (query) =>
    request(`/students?query=${encodeURIComponent(query || "")}`),
  getStudents: () =>
    request("/students"),
  addSchedule: (payload) =>
    request("/schedules", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  addCompany: (payload) =>
    request("/companies", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  downloadCertificate: async (hallticketNo, fallbackName) => {
    const response = await fetch(`${BASE_URL}/students/${encodeURIComponent(hallticketNo)}/certificate`);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to download certificate");
    }
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fallbackName || "certificate.bin";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }
};
