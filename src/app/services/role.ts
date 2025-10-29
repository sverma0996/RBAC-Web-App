import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class RoleService {
  private roles = [
    {
      name: 'Admin',
      pages: ['dashboard', 'users', 'roles', 'reports'],
      features: ['add', 'edit', 'delete'],
    },
  ];

  getRoles() {
    return this.roles;
  }

  addRole(role: any) {
    this.roles.push(role);
  }

  deleteRole(i: number) {
    this.roles.splice(i, 1);
  }
}
