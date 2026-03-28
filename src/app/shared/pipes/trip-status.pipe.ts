import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'tripStatus' })
export class TripStatusPipe implements PipeTransform {
  private readonly statusMap: Record<string, string> = {
    pending: 'Pending',
    in_progress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled',
  };

  transform(value: string): string {
    return this.statusMap[value] ?? value;
  }
}
