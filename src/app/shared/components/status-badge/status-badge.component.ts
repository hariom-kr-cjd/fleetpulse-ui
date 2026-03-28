import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  template: `
    <span class="badge" [ngClass]="badgeClass">{{ status | tripStatus }}</span>
  `,
  styles: [
    `
      .badge {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 500;
        text-transform: uppercase;
      }
      .badge-default {
        background: #37374a;
        color: #b0b0c0;
      }
      .badge-active {
        background: #1b5e20;
        color: #a5d6a7;
      }
      .badge-completed {
        background: #00695c;
        color: #80cbc4;
      }
      .badge-warn {
        background: #b71c1c;
        color: #ef9a9a;
      }
    `,
  ],
})
export class StatusBadgeComponent {
  @Input() status = '';

  get badgeClass(): string {
    switch (this.status) {
      case 'on_trip':
      case 'in_progress':
      case 'on_duty':
        return 'badge-active';
      case 'completed':
        return 'badge-completed';
      case 'maintenance':
      case 'cancelled':
        return 'badge-warn';
      default:
        return 'badge-default';
    }
  }
}
