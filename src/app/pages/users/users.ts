import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { UserService } from '../../services/user';
import { RoleService } from '../../services/role';
import { AuthService } from '../../services/auth';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users.html',
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  roles: any[] = [];
  form!: FormGroup;
  currentRole: any;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private roleService: RoleService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    this.form = this.fb.group({ username: [''], password: [''], role: [''] });
    this.users = this.userService.getUsers();
    this.roles = this.roleService.getRoles();
    this.currentRole = this.auth.getUser()?.role;
  }

  can(feature: string) {
    return this.currentRole?.features?.includes(feature);
  }

  addUser() {
    if (this.form.valid) {
      this.userService.addUser(this.form.value);
      this.users = this.userService.getUsers();
      this.form.reset();
    }
  }

  deleteUser(i: number) {
    this.userService.deleteUser(i);
    this.users = this.userService.getUsers();
  }
}
