import { Response } from 'express';
import { AuthenticatedRequest } from '../middlewares/auth.middleware';
import { sendError } from './http-response.utils';

export interface AuthContext {
  userId: string;
  workspaceId: string;
}

export function requireAuthContext(
  req: AuthenticatedRequest,
  res: Response
): AuthContext | null {
  const userId = req.user?.id;
  const workspaceId = req.user?.workspaceId;

  if (!userId || !workspaceId) {
    sendError(res, 401, 'UNAUTHORIZED', 'Unauthorized: authenticated workspace context is required');
    return null;
  }

  return { userId, workspaceId };
}
