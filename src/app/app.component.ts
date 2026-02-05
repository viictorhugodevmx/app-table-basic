import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FilterUsersPipe } from './pipes/filter-users.pipe';

type User = {
  name: string;
  email: string;
  role: string;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, FilterUsersPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  filterText = '';

  users: User[] = [
    { name: 'Juan Pérez', email: 'juan@mail.com', role: 'Admin' },
    { name: 'María López', email: 'maria@mail.com', role: 'Editor' },
    { name: 'Carlos Ruiz', email: 'carlos@mail.com', role: 'Viewer' },
    { name: 'Ana Torres', email: 'ana@mail.com', role: 'Admin' }
  ];

}
