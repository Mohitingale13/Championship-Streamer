import { z } from 'zod';
import { 
  insertAdminSchema, 
  insertSportSchema, 
  insertTeamSchema, 
  insertMatchSchema,
  insertCricketStatsSchema,
  insertPointsTableSchema,
  insertGCPointsSchema,
  admins,
  sports,
  teams,
  matches,
  cricketStats,
  pointsTable,
  gcPoints
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  auth: {
    login: {
      method: 'POST' as const,
      path: '/api/auth/login',
      input: z.object({
        username: z.string(),
        password: z.string(),
      }),
      responses: {
        200: z.object({ message: z.string(), user: z.custom<typeof admins.$inferSelect>() }),
        401: errorSchemas.unauthorized,
      },
    },
    logout: {
      method: 'POST' as const,
      path: '/api/auth/logout',
      responses: {
        200: z.object({ message: z.string() }),
      },
    },
  },
  sports: {
    list: {
      method: 'GET' as const,
      path: '/api/sports',
      responses: {
        200: z.array(z.custom<typeof sports.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/sports/:id',
      responses: {
        200: z.custom<typeof sports.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
  },
  matches: {
    list: {
      method: 'GET' as const,
      path: '/api/matches',
      input: z.object({
        sportId: z.coerce.number().optional(),
        status: z.enum(['upcoming', 'live', 'completed']).optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof matches.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/matches',
      input: insertMatchSchema,
      responses: {
        201: z.custom<typeof matches.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/matches/:id',
      input: insertMatchSchema.partial(),
      responses: {
        200: z.custom<typeof matches.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/matches/:id',
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
  },
  teams: {
    list: {
      method: 'GET' as const,
      path: '/api/teams',
      input: z.object({
        sportId: z.coerce.number().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof teams.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/teams',
      input: insertTeamSchema,
      responses: {
        201: z.custom<typeof teams.$inferSelect>(),
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/teams/:id',
      input: insertTeamSchema.partial(),
      responses: {
        200: z.custom<typeof teams.$inferSelect>(),
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/teams/:id',
      responses: {
        204: z.void(),
      },
    },
  },
  cricket: {
    stats: {
      method: 'GET' as const,
      path: '/api/cricket/stats',
      responses: {
        200: z.array(z.custom<typeof cricketStats.$inferSelect>()),
      },
    },
    updateStats: {
      method: 'POST' as const,
      path: '/api/cricket/stats',
      input: insertCricketStatsSchema,
      responses: {
        200: z.custom<typeof cricketStats.$inferSelect>(),
      },
    },
  },
  points: {
    list: {
      method: 'GET' as const,
      path: '/api/points/:sportId',
      responses: {
        200: z.array(z.custom<typeof pointsTable.$inferSelect>()),
      },
    },
    update: {
      method: 'POST' as const,
      path: '/api/points',
      input: insertPointsTableSchema,
      responses: {
        200: z.custom<typeof pointsTable.$inferSelect>(),
      },
    },
  },
  gcPoints: {
    list: {
      method: 'GET' as const,
      path: '/api/gc-points',
      responses: {
        200: z.array(z.custom<typeof gcPoints.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/gc-points',
      input: insertGCPointsSchema,
      responses: {
        201: z.custom<typeof gcPoints.$inferSelect>(),
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/gc-points/:id',
      input: insertGCPointsSchema.partial(),
      responses: {
        200: z.custom<typeof gcPoints.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/gc-points/:id',
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  const queryParams: Record<string, string | number> = {};
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        // Handle path parameters
        url = url.replace(`:${key}`, String(value));
      } else {
        // Collect non-path parameters as query parameters
        queryParams[key] = value;
      }
    });
    
    // Add query parameters
    const queryString = Object.entries(queryParams)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
      .join('&');
    
    if (queryString) {
      url += (url.includes('?') ? '&' : '?') + queryString;
    }
  }
  
  return url;
}
