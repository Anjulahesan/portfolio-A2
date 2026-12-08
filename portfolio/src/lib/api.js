const BASE_URL = import.meta.env.DEV ? "http://localhost:3000" : "";
const API_URL = `${BASE_URL}/api`;

// Helper to build headers (adds Bearer token automatically if provided)
const authHeaders = (token) => ({
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

export const signin = async (user) => {
  const response = await fetch(`${BASE_URL}/auth/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return await response.json();
};

export const signout = async () => {
  const response = await fetch(`${BASE_URL}/auth/signout`, {
    method: "GET",
  });
  return await response.json();
};

export const signup = async (user) => {
  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return await response.json();
};


export const getProjects = async () => {
  const response = await fetch(`${API_URL}/projects`, {
    method: "GET",
  });
  return await response.json();
};

export const createProject = async (project, token) => {
  const response = await fetch(`${API_URL}/projects`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(project),
  });
  return await response.json();
};

export const updateProject = async (id, project, token) => {
  const response = await fetch(`${API_URL}/projects/${id}`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(project),
  });
  return await response.json();
};

export const deleteProject = async (id, token) => {
  const response = await fetch(`${API_URL}/projects/${id}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
  return await response.json();
};


export const getQualifications = async () => {
  const response = await fetch(`${API_URL}/qualifications`, {
    method: "GET",
  });
  return await response.json();
};

export const createQualification = async (qualification, token) => {
  const response = await fetch(`${API_URL}/qualifications`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify(qualification),
  });
  return await response.json();
};

export const updateQualification = async (id, qualification, token) => {
  const response = await fetch(`${API_URL}/qualifications/${id}`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify(qualification),
  });
  return await response.json();
};

export const deleteQualification = async (id, token) => {
  const response = await fetch(`${API_URL}/qualifications/${id}`, {
    method: "DELETE",
    headers: {
      "Accept": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });
  return await response.json();
};


// CREATE CONTACT - Public
export const createContact = async (data) => {
    const response = await fetch(`${API_URL}/contacts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    return response.json();
};


// GET CONTACTS - Admin only
export const getContacts = async (token) => {
    const response = await fetch(`${API_URL}/contacts`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.json();
};


// DELETE CONTACT - Admin only
export const deleteContact = async (id, token) => {
    const response = await fetch(`${API_URL}/contacts/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.json();
};