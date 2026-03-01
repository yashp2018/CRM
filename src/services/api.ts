const API_BASE = "http://localhost:5000/api";

export const loginUser = async (email: string, password: string) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) throw new Error("Login failed");

  return res.json();
};

export const getStaffDashboard = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/staff/dashboard`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};

export const getNextLead = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/staff/leads/next`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};

export const startCall = async (leadId: number) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/staff/call/start`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ leadId }),
  });

  return res.json();
};

export const completeCall = async (payload: any) => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/staff/call/complete`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  return res.json();
};

export const startSession = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/staff/session/start`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};

export const endSession = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/staff/session/end`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};

export const startBreak = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/staff/break/start`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};

export const endBreak = async () => {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE}/staff/break/end`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return res.json();
};
