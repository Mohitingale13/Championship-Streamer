import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { apiRequest } from "@/lib/queryClient";

export function useGCPoints() {
  return useQuery({
    queryKey: [api.gcPoints.list.path],
    queryFn: async () => {
      const res = await fetch(api.gcPoints.list.path);
      if (!res.ok) throw new Error("Failed to fetch GC Points");
      return api.gcPoints.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateGCPoints() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest(
        api.gcPoints.create.method,
        api.gcPoints.create.path,
        data
      );
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.gcPoints.list.path] });
    },
  });
}

export function useUpdateGCPoints() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      const { id, ...rest } = data;
      const url = buildUrl(api.gcPoints.update.path, { id });
      const res = await apiRequest(api.gcPoints.update.method, url, rest);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.gcPoints.list.path] });
    },
  });
}

export function useDeleteGCPoints() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.gcPoints.delete.path, { id });
      await apiRequest(api.gcPoints.delete.method, url);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.gcPoints.list.path] });
    },
  });
}
