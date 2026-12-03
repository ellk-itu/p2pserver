import { z } from "zod";

export const components = {
  schemas: {
    RegisterRequest: z.object({
      /** Format: email */
      email: z.email(),
      /** Format: password */
      password: z.string().min(8),
      /** Format: string */
      username: z.string().min(1),
    }),
    LoginRequest: z.object({
      /** Format: email */
      email: z.email().optional(),
      /** Format: string */
      username: z.string().min(1).optional(),
      /** Format: password */
      password: z.string(),
    }),
    AuthResponse: z.object({
      user: z.object({
        id: z.uuidv7(),
        email: z.email(),
        username: z.string(),
        createdAt: z.iso.date(),
      }),
      /** @description JWT access token */
      accessToken: z.string(),
      /** @constant */
      tokenType: "Bearer",
      /**
       * @description Token lifetime in seconds
       * @example 3600
       */
      expiresIn: z.number().positive(),
    }),
  },
};
