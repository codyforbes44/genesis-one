import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";

interface UseSessionOptions {
  /** Redirect to this path if user is not authenticated */
  redirectOnUnauthenticated?: string;
  /** Whether to listen for auth state changes (default: true) */
  listenToChanges?: boolean;
}

interface UseSessionReturn {
  /** The user ID if authenticated, null otherwise */
  userId: string | null;
  /** The full user object if authenticated */
  user: User | null;
  /** Whether the session is currently loading */
  loading: boolean;
  /** Any error that occurred during session loading */
  error: Error | null;
  /** Function to retry loading the session */
  retry: () => Promise<void>;
}

/**
 * Hook for managing user session state with Supabase auth.
 * Handles loading states, error handling, and optional redirects.
 */
export function useSession(options: UseSessionOptions = {}): UseSessionReturn {
  const { redirectOnUnauthenticated, listenToChanges = true } = options;
  const navigate = redirectOnUnauthenticated ? useNavigate() : undefined;
  
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadSession = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      
      if (!session && redirectOnUnauthenticated && navigate) {
        navigate(redirectOnUnauthenticated);
        return;
      }
      
      setUser(session?.user ?? null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load session"));
    } finally {
      setLoading(false);
    }
  }, [navigate, redirectOnUnauthenticated]);

  useEffect(() => {
    loadSession();

    if (!listenToChanges) return;

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && redirectOnUnauthenticated && navigate) {
        navigate(redirectOnUnauthenticated);
      } else {
        setUser(session?.user ?? null);
      }
    });

    return () => subscription.unsubscribe();
  }, [loadSession, listenToChanges, navigate, redirectOnUnauthenticated]);

  return {
    userId: user?.id ?? null,
    user,
    loading,
    error,
    retry: loadSession,
  };
}
