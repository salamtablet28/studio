'use server';

import { z } from 'zod';
import { TicketRequestSchema } from '@/lib/schema';

export async function submitTicketRequest(data: z.infer<typeof TicketRequestSchema>) {
  const validation = TicketRequestSchema.safeParse(data);

  if (!validation.success) {
    // This is a simplified error handling. In a real app, you'd want to
    // return the specific validation errors to the form.
    const message = validation.error.errors.map(e => e.message).join(', ');
    return {
      success: false,
      message: message || 'Invalid data provided.',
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
