import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";
import type { InsertMatch } from "@shared/schema";

type MatchFilters = z.infer<Exclude<typeof api.matches.list.input, undefined>>;

export function useMatches(filters?: MatchFilters) {
  return useQuery({
    queryKey: [api.matches.list.path, filters],
    queryFn: async () => {
      const url = new URL(api.matches.list.path, window.location.origin);
      if (filters) {
        if (filters.sportId) url.searchParams.set("sportId", String(filters.sportId));
        if (filters.status) url.searchParams.set("status", filters.status);
      }
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch matches");
      return api.matches.list.responses[200].parse(await res.json());
    },
    refetchInterval: 10000, // Poll every 10s for live scores
  });
}

export function useCreateMatch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertMatch) => {
      const res = await fetch(api.matches.create.path, {
        method: api.matches.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create match");
      return api.matches.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.matches.list.path] }),
  });
}

export function useUpdateMatch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertMatch>) => {
      const url = buildUrl(api.matches.update.path, { id });
      const res = await fetch(url, {
        method: api.matches.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("Failed to update match");
      return api.matches.update.responses[200].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.matches.list.path] }),
  });
}

export function useDeleteMatch() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.matches.delete.path, { id });
      const res = await fetch(url, {
        method: api.matches.delete.method,
      });
      if (!res.ok) throw new Error("Failed to delete match");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.matches.list.path] }),
  });
}
