import { Component, computed, effect, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelect, MatOption } from '@angular/material/select';
import { rolesService } from '../../../../core/service/roles/roles.service';

@Component({
  selector: 'app-create-user',
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatLabel,
    MatSelect,
    MatOption,
  ],
  templateUrl: './CreateUserDialog.html',
  styleUrl: './CreateUserDialog.css',
})
export class CreateUserDialog {
  private dialogRef = inject(MatDialogRef<CreateUserDialog>);

  // Signals del formulario
  name = signal('');
  email = signal('');
  password = signal('');
  selectedRoles = signal([]);
  roles = computed(() => this.rolesService.rolesResource.value());

  constructor(private rolesService: rolesService) {
    effect(() => {
      console.log(this.selectedRoles());
    });
  }
  onselectedRoles($event: any) {
    this.selectedRoles.set($event)
  }
  save() {
    this.dialogRef.close({
      userName: this.name(),
      email: this.email(),
      password: this.password(),
      roles:this.selectedRoles()
    });
  }

  close() {
    this.dialogRef.close();
  }
}
