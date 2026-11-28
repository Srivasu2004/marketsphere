const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

async function sellerFetch(endpoint: string, options: RequestInit = {}) {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "API request failed");
  }

  return data;
}

export const sellerApi = {
  getStore: () => sellerFetch("/api/seller/store"),

  updateStore: (data: any) =>
    sellerFetch("/api/seller/store", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  getProducts: () => sellerFetch("/api/seller/products"),

  createProduct: (data: any) =>
    sellerFetch("/api/seller/products", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  updateProduct: (id: string, data: any) =>
    sellerFetch(`/api/seller/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  getInventory: () => sellerFetch("/api/seller/inventory"),

  updateInventory: (id: string, quantity: number) =>
    sellerFetch(`/api/seller/inventory/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ quantity }),
    }),
};