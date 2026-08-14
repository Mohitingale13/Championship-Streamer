import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertMatch } from "@shared/schema";

export function LiveScoreListener() {
  const queryClient = useQueryClient();

  useEffect(() => {
    // Open a persistent connection to the SSE endpoint
    const eventSource = new EventSource("/api/live-scores");

    eventSource.addEventListener("match-updated", (event) => {
      try {
        const data = JSON.parse(event.data);
        const updatedMatch = data.match;

        if (updatedMatch) {
          // Surgically update all queries that start with the matches list path
          queryClient.setQueriesData({ queryKey: [api.matches.list.path] }, (oldData: any) => {
            if (!Array.isArray(oldData)) return oldData;
            
            return oldData.map((match: any) => 
              match.id === updatedMatch.id ? updatedMatch : match
            );
          });
        }
      } catch (err) {
        console.error("Failed to parse match-updated event", err);
      }
    });

    eventSource.onerror = (err) => {
      console.error("SSE connection error", err);
      // Browser automatically attempts to reconnect on error,
      // so we don't need a custom reconnect loop here.
    };

    // Cleanup when the component unmounts (e.g. closing the app/tab)
    return () => {
      eventSource.close();
    };
  }, [queryClient]);

  // This component doesn't render anything visible
  return null;
}
