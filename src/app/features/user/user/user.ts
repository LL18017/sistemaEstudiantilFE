import { Component, computed, effect } from '@angular/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import {  MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { userDto } from '../../../core/model/dto/useDto';
import { UserService } from '../../../core/service/user/user.service';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAnchor, MatButton, MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { CreateUserDialog } from '../dialogs/CreateUserDialog/CreateUserDialog';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-user',
  imports: [
    MatIconModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormField,
    MatLabel,
    MatInputModule,
    MatAnchor,
    MatButtonModule,
  ],
  providers:[MatSnackBar],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  displayedColumns: string[] = ['id', 'name', 'email', 'actions'];
  dataSource = new MatTableDataSource<userDto>();
  users = computed(() => this.userService.usersResource.value());
  loading = computed(() => this.userService.usersResource.isLoading());
  showCreateDialog: boolean = true;

  constructor(
    private userService: UserService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
  ) {
    effect(() => {
      this.dataSource.data = this.users();
    });
  }
  openCreateDialog() {
    const ref = this.dialog.open(CreateUserDialog, {
      width: '500px',
    });

    ref.afterClosed().subscribe((result) => {
      if (!result) return;

      this.userService.createUser(result).subscribe({
        next: () => {
          this.snackBar.open("Usuario Creado Exitosamente", 'Cerrar', {
            duration: 4000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
          });
        },
      });
      this.userService.usersResource.reload();
    });
  }
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
  onShowAddUser() {
    this.showCreateDialog = true;
  }
}
