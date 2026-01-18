import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";

export function useSports() {
  return useQuery({
    queryKey: [api.sports.list.path],
    queryFn: async () => {
      const res = await fetch(api.sports.list.path);
      if (!res.ok) throw new Error("Failed to fetch sports");
      return api.sports.list.responses[200].parse(await res.json());
    },
  });
}

export function useSport(id: number) {
  return useQuery({
    queryKey: [api.sports.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.sports.get.path, { id });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch sport");
      return api.sports.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}
