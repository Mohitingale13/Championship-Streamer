import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { InsertCricketStat, InsertPointsEntry } from "@shared/schema";

export function useCricketStats() {
  return useQuery({
    queryKey: [api.cricket.stats.path],
    queryFn: async () => {
      const res = await fetch(api.cricket.stats.path);
      if (!res.ok) throw new Error("Failed to fetch stats");
      return api.cricket.stats.responses[200].parse(await res.json());
    },
  });
}

export function useUpdateCricketStats() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertCricketStat) => {
      const res = await fetch(api.cricket.updateStats.path, {
        method: api.cricket.updateStats.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update stats");
      return api.cricket.updateStats.responses[200].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.cricket.stats.path] }),
  });
}

export function usePointsTable(sportId: number) {
  return useQuery({
    queryKey: [api.points.list.path, sportId],
    queryFn: async () => {
      const url = buildUrl(api.points.list.path, { sportId });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch points table");
      return api.points.list.responses[200].parse(await res.json());
    },
    enabled: !!sportId,
  });
}

export function useUpdatePoints() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertPointsEntry) => {
      const res = await fetch(api.points.update.path, {
        method: api.points.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to update points");
      return api.points.update.responses[200].parse(await res.json());
    },
    onSuccess: (_, variables) => 
      queryClient.invalidateQueries({ 
        queryKey: [api.points.list.path, variables.sportId] 
      }),
  });
}
