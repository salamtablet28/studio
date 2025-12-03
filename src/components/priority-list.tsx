'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { BellPlus, Zap, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { aiPriorityList, type AiPriorityListOutput } from '@/ai/ai-priority-list';

export function PriorityList() {
  const [priorityRoutes, setPriorityRoutes] = React.useState<AiPriorityListOutput['priorityList']>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    async function getPriorityList() {
      try {
        setIsLoading(true);
        setError(null);

        // In a real app, these would come from user data and available ticket data
        const userPreferences = "User previously booked Jakarta to Bandung on weekends. Prefers morning departures.";
        const availableTickets = "Jakarta (GMR) to Bandung (BD) - 2024-08-10 08:00; Surabaya (SGU) to Yogyakarta (YK) - 2024-08-11 10:00; Jakarta (GMR) to Semarang (SMT) - 2024-08-12 12:00; Bandung (BD) to Surabaya (SGU) - 2024-08-13 14:00.";
        const mostCommonRoutes = "Jakarta-Bandung, Surabaya-Yogyakarta";
        const mostCommonDates = "Weekends, Public Holidays";

        const result = await aiPriorityList({
          userPreferences,
          availableTickets,
          mostCommonRoutes,
          mostCommonDates,
        });

        setPriorityRoutes(result.priorityList);
      } catch (e) {
        console.error(e);
        setError('Failed to load AI priority list. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    }

    getPriorityList();
  }, []);


  return (
    <Card className="flex-1">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-accent" />
            <CardTitle>AI Priority List</CardTitle>
        </div>
        <CardDescription>
          Your personalized, AI-curated list of routes to monitor.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center items-center h-48">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
          </div>
        ) : error ? (
           <div className="text-destructive-foreground bg-destructive/80 p-4 rounded-md text-center">
            {error}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Route</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>AI Reason</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {priorityRoutes.map((route, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{route.origin} → {route.destination}</TableCell>
                  <TableCell>{route.date}</TableCell>
                  <TableCell>
                    <Badge variant={route.priority === 'High' ? 'destructive' : 'secondary'}>{route.reason}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <BellPlus className="mr-2 h-4 w-4" />
                      Notify Me
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
