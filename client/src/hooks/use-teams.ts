import { useQuery, useMutation } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";

export function useTeams(sportId?: number) {
  return useQuery({
    queryKey: sportId ? ["/api/teams", { sportId }] : ["/api/teams"],
    queryFn: async () => {
      const url = sportId ? buildUrl(api.teams.list.path, { sportId }) : api.teams.list.path;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch teams");
      return res.json();
    },
    refetchInterval: 5000, // Real-time polling
  });
}

export function useCreateTeam() {
  return useMutation({
    mutationFn: async (team: any) => {
      const res = await apiRequest("POST", api.teams.create.path, team);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/teams"] });
    },
  });
}

export function useUpdateTeam() {
  return useMutation({
    mutationFn: async ({ id, ...team }: any) => {
      const res = await apiRequest("PUT", buildUrl(api.teams.update.path, { id }), team);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/teams"] });
    },
  });
}

export function useDeleteTeam() {
  return useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", buildUrl(api.teams.delete.path, { id }));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/teams"] });
    },
  });
}
