import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
})
export class DashboardComponent implements OnInit {
  user: any;

  constructor(private router: Router, private auth: AuthService) {}

  ngOnInit() {
    this.user = this.auth.getUser();
  }

  can(page: string) {
    return this.user?.role.pages.includes(page);
  }

  go(path: string) {
    this.router.navigate(['/' + path]);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
