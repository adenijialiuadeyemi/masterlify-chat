import { useEffect, useState } from "react";
import axios from "axios";
import api from "../lib/axios";

interface User {
  id: string;
  name: string;
  email: string;
  image: string | undefined;
  bio: string | undefined;
}

export function useUsers(search: string) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      setLoading(true);
      setError(null);

      try {
        const { data } = await api.get<{ users: User[] }>("/users", {
          params: { search },
          signal: controller.signal,
        });

        if (!Array.isArray(data.users)) {
          throw new Error("The server returned an invalid users response.");
        }

        setUsers(data.users);
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error("Fetch users error:", error);
        setUsers([]);
        setError(
          axios.isAxiosError<{ message?: string }>(error)
            ? error.response?.data?.message || error.message
            : error instanceof Error
              ? error.message
              : "Unable to load users. Please try again.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    const timeout = setTimeout(() => {
      void fetchUsers();
    }, 500);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search, retryCount]);

  return { users, loading, error, retry: () => setRetryCount((count) => count + 1) };
}