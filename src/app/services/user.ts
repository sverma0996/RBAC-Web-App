import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {
  private key = 'users';

  constructor() {
    const data = localStorage.getItem(this.key);
    if (!data) {
      localStorage.setItem(
        this.key,
        JSON.stringify([{ username: 'admin', password: '123', role: 'Admin' }])
      );
    }
  }

  getUsers() {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  addUser(user: any) {
    const users = this.getUsers();
    users.push(user);
    localStorage.setItem(this.key, JSON.stringify(users));
  }

  deleteUser(i: number) {
    const users = this.getUsers();
    users.splice(i, 1);
    localStorage.setItem(this.key, JSON.stringify(users));
  }

  findUser(username: string, password: string) {
    return this.getUsers().find((u: any) => u.username === username && u.password === password);
  }
}
