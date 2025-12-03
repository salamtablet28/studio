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
import { BellPlus, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const priorityRoutes = [
  { id: 1, origin: 'Jakarta (GMR)', destination: 'Bandung (BD)', date: 'Any Weekend', reason: 'Previously Booked', priority: 'High' },
  { id: 2, origin: 'Surabaya (SGU)', destination: 'Yogyakarta (YK)', date: 'Next 30 Days', reason: 'Popular Route', priority: 'Medium' },
  { id: 3, origin: 'Jakarta (GMR)', destination: 'Semarang (SMT)', date: 'Holidays', reason: 'AI Suggestion', priority: 'Medium' },
  { id: 4, origin: 'Bandung (BD)', destination: 'Surabaya (SGU)', date: 'Any', reason: 'Popular Route', priority: 'Low' },
];

export function PriorityList() {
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
            {priorityRoutes.map((route) => (
              <TableRow key={route.id}>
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
      </CardContent>
    </Card>
  );
}
