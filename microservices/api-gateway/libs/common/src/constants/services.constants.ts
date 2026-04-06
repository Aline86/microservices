export const SERVICES = {
  API_GATEWAY: 'API_GATEWAY',
  AUTH_SERVICE: 'auth-service',
  USERS_SERVICE: 'users-service',
  EVENTS_SERVICE: 'events-service',
  AI_SERVICE: 'ai_service',
  NOTIFICATION_SERVICE: 'notifications-service',
} as const;

export const SERVICES_PORTS = {
  API_GATEWAY: 3001,
  AUTH_SERVICE: 3002,
  USERS_SERVICE: 3003,
  EVENTS_SERVICE: 3004,
  AI_SERVICE: 3005,
  NOTIFICATION_SERVICE: 3006,
} as const;
