import { Injectable } from '@angular/core';
import { RoleService } from '../services/role';
import { UserService } from '../services/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userKey = 'loggedUser';

  constructor(private roleService: RoleService, private userService: UserService) {}

  login(username: string, password: string) {
    if (username === 'admin' && password === '123') {
      const adminRole = this.roleService.getRoles().find((r) => r.name === 'Admin');
      const user = { username, role: adminRole };
      localStorage.setItem(this.userKey, JSON.stringify(user));
      return true;
    }

    const user = this.userService.findUser(username, password);
    if (user) {
      const role = this.roleService.getRoles().find((r) => r.name === user.role);
      if (role) {
        localStorage.setItem(this.userKey, JSON.stringify({ username, role }));
        return true;
      }
    }

    return false;
  }

  logout() {
    localStorage.removeItem(this.userKey);
  }

  getUser() {
    const data = localStorage.getItem(this.userKey);
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn() {
    return !!this.getUser();
  }
}
