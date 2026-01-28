const API_URL = "/api/users";

import usersMock from "../mocks/users.json";

export interface User {
  id: number;
  name: string;
  surname: string;
  email: string;
}

export async function getUsers(): Promise<User[]> {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Error fetching users");
    }
    return response.json();
  } catch (err) {
    // Fallback to local mock data when backend is unreachable
    console.warn("getUsers: falling back to mock data", err);
    return usersMock as User[];
  }
}

export async function getUserById(id: number): Promise<User | null> {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    if (!response.ok) {
      throw new Error("Error fetching user");
    }
    return response.json();
  } catch (err) {
    console.warn("getUserById: backend failed, using mock data", err);
    const users = usersMock as User[];
    return users.find((u) => u.id === Number(id)) ?? null;
  }
}

export async function createUser(user: Omit<User, "id">): Promise<User> {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    if (!response.ok) {
      throw new Error("Error creating user");
    }
    return response.json();
  } catch (err) {
    // When backend unavailable, simulate creation locally
    console.warn("createUser: backend unavailable, returning simulated user", err);
    const users = usersMock as User[];
    const maxId = users.reduce((m, u) => Math.max(m, u.id), 0);
    const created: User = { id: maxId + 1, ...user } as User;
    return Promise.resolve(created);
  }
}
