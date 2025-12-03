'use server';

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

export async function submitTicketRequest(data: z.infer<typeof TicketRequestSchema>) {
  const validation = TicketRequestSchema.safeParse(data);

  if (!validation.success) {
    return {
      success: false,
      message: 'Invalid data provided.',
    };
  }
  
  // In a real app, you would save this to a database and start monitoring.
  console.log('New ticket request received:', validation.data);
  // And also send a confirmation email.

  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Simulate a potential failure
  if (Math.random() > 0.9) {
    return {
      success: false,
      message: "Failed to connect to the monitoring service. Please try again."
    }
  }

  return { 
    success: true, 
    message: `Monitoring started! We'll notify you at ${validation.data.email} when your ticket becomes available.` 
  };
}
