import { z } from 'zod';

export const TicketRequestSchema = z.object({
  origin: z.string().min(3, { message: 'Origin must be at least 3 characters.' }),
  destination: z.string().min(3, { message: 'Destination must be at least 3 characters.' }),
  date: z.date({
    required_error: 'A date is required.',
  }),
  seat: z.string().optional(),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
});
