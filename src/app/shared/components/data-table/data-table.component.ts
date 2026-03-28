import {
  Component,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  AfterViewInit,
} from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-data-table',
  template: `
    <div class="table-wrapper">
      <table mat-table [dataSource]="tableDataSource" matSort (matSortChange)="onSort($event)">
        <ng-container *ngFor="let col of columns" [matColumnDef]="col">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>
            {{ col | titlecase }}
          </th>
          <td mat-cell *matCellDef="let row">{{ row[col] }}</td>
        </ng-container>

        <ng-container matColumnDef="actions" *ngIf="showActions">
          <th mat-header-cell *matHeaderCellDef>Actions</th>
          <td mat-cell *matCellDef="let row">
            <ng-content></ng-content>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns"></tr>
      </table>

      <mat-paginator
        [length]="totalItems"
        [pageSize]="pageSize"
        [pageSizeOptions]="[5, 10, 25]"
        (page)="onPage($event)"
        showFirstLastButtons
      ></mat-paginator>
    </div>
  `,
  styles: [
    `
      .table-wrapper {
        overflow-x: auto;
      }
      table {
        width: 100%;
      }
    `,
  ],
})
export class DataTableComponent implements AfterViewInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  @Input() columns: string[] = [];
  @Input() displayedColumns: string[] = [];
  @Input() totalItems = 0;
  @Input() pageSize = 10;
  @Input() showActions = false;

  @Input() set dataSource(value: unknown[]) {
    this.tableDataSource.data = value;
  }

  @Output() pageChange = new EventEmitter<{ page: number; limit: number }>();
  @Output() sortChange = new EventEmitter<{
    active: string;
    direction: string;
  }>();

  tableDataSource = new MatTableDataSource<unknown>();

  ngAfterViewInit(): void {
    this.tableDataSource.sort = this.sort;
  }

  onPage(event: PageEvent): void {
    this.pageChange.emit({ page: event.pageIndex + 1, limit: event.pageSize });
  }

  onSort(event: Sort): void {
    this.sortChange.emit({
      active: event.active,
      direction: event.direction,
    });
  }
}
