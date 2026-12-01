import { z } from 'zod';

export const loginRequestSchema = z
  .object({
    username: z.string().meta({ description: 'Nazar username.' }),
    password: z.string().meta({ description: 'Nazar password.' }),
  })
  .meta({ id: 'LoginRequest' });
