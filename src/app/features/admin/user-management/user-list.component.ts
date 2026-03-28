import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { PaginationMeta, User, UserRole } from '../../../core/models/api.models';
import {
  ConfirmDialogComponent,
  ConfirmDialogData,
} from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { AdminService } from '../services/admin.service';
import { UserFormDialogComponent } from './user-form-dialog.component';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
})
export class UserListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns: readonly string[] = ['name', 'email', 'role', 'isActive', 'actions'];
  dataSource = new MatTableDataSource<User>([]);
  paginationMeta: PaginationMeta = { total: 0, page: 1, limit: 10, pages: 0 };

  searchControl = new FormControl('');
  roleFilterControl = new FormControl('');
  roles: readonly UserRole[] = ['admin', 'fleet_manager', 'driver'];

  loading = false;

  constructor(
    private readonly adminService: AdminService,
    private readonly dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadUsers();

    this.searchControl.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe(() => this.loadUsers(1));

    this.roleFilterControl.valueChanges.subscribe(() => this.loadUsers(1));
  }

  loadUsers(page = 1): void {
    this.loading = true;
    this.adminService
      .getUsers({
        page,
        limit: this.paginationMeta.limit,
        search: this.searchControl.value || undefined,
        role: this.roleFilterControl.value || undefined,
      })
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
    this.loadUsers(event.pageIndex + 1);
  }

  openEditDialog(user: User): void {
    const dialogRef = this.dialog.open(UserFormDialogComponent, {
      width: '480px',
      data: { ...user },
    });

    dialogRef.afterClosed().subscribe((result: User | undefined) => {
      if (result) {
        this.loadUsers(this.paginationMeta.page);
      }
    });
  }

  deactivateUser(user: User): void {
    const data: ConfirmDialogData = {
      title: 'Deactivate User',
      message: `Are you sure you want to deactivate ${user.name}?`,
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data,
    });

    dialogRef.afterClosed().subscribe((confirmed: boolean) => {
      if (confirmed) {
        this.adminService.deleteUser(user._id).subscribe({
          next: () => this.loadUsers(this.paginationMeta.page),
        });
      }
    });
  }
}
