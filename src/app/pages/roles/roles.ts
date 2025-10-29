import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { RoleService } from '../../services/role';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './roles.html',
})
export class RolesComponent implements OnInit {
  form!: FormGroup;
  roles: any[] = [];

  constructor(private fb: FormBuilder, private roleService: RoleService) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: [''],
      pages: [''],
      features: [''],
    });
    this.roles = this.roleService.getRoles();
  }

  addRole() {
    if (this.form.valid) {
      const { name, pages, features } = this.form.value;
      const roleObj = {
        name,
        pages: pages?.split(',').map((p: string) => p.trim()) || [],
        features: features?.split(',').map((f: string) => f.trim()) || [],
      };

      if (!roleObj.pages.includes('dashboard')) {
        roleObj.pages = ['dashboard', ...roleObj.pages];
      }

      this.roleService.addRole(roleObj);
      this.roles = this.roleService.getRoles();
      this.form.reset();
    }
  }

  deleteRole(i: number) {
    this.roleService.deleteRole(i);
    this.roles = this.roleService.getRoles();
  }
}
