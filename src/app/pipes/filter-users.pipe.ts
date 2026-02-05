import { Pipe, PipeTransform } from '@angular/core';

type User = {
  name: string;
  email: string;
  role: string;
};

@Pipe({
  name: 'filterUsers',
  standalone: true
})
export class FilterUsersPipe implements PipeTransform {

  transform(users: User[], search: string): User[] {
    if (!search) return users;

    const query = search.toLowerCase();

    return users.filter(user =>
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query) ||
      user.role.toLowerCase().includes(query)
    );
  }
}
