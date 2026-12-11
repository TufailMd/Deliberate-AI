const API_URL = import.meta.env.VITE_API_URL;

export const uploadPdf = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/api/documents/upload`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "PDF upload failed");
  }

  return data;
};

export const createTextDocument = async (title, text) => {
  const response = await fetch(`${API_URL}/api/documents/text`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, text }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Notes upload failed");
  }

  return data;
};

export const getDocuments = async () => {
  const response = await fetch(`${API_URL}/api/documents`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch documents");
  }

  return data.documents;
};

export const deleteDocument = async (id) => {
  const response = await fetch(`${API_URL}/api/documents/${id}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Delete failed");
  }

  return data;
};
