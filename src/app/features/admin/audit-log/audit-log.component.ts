import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { AuditLog, PaginationMeta, User } from '../../../core/models/api.models';
import { AdminService } from '../services/admin.service';

@Component({
  selector: 'app-audit-log',
  templateUrl: './audit-log.component.html',
  styleUrls: ['./audit-log.component.scss'],
})
export class AuditLogComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns: readonly string[] = ['action', 'user', 'resource', 'resourceId', 'createdAt'];
  dataSource = new MatTableDataSource<AuditLog>([]);
  paginationMeta: PaginationMeta = { total: 0, page: 1, limit: 10, pages: 0 };
  loading = false;

  constructor(private readonly adminService: AdminService) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs(page = 1): void {
    this.loading = true;
    this.adminService
      .getAuditLogs({ page, limit: this.paginationMeta.limit })
      .subscribe({
        next: (res) => {
          this.dataSource.data = res.data;
          this.paginationMeta = res.meta;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
        },
      });
  }

  onPageChange(event: PageEvent): void {
    this.paginationMeta = { ...this.paginationMeta, limit: event.pageSize };
    this.loadLogs(event.pageIndex + 1);
  }

  getUserName(userId: string | User): string {
    if (typeof userId === 'string') {
      return userId;
    }
    return userId.name;
  }
}
