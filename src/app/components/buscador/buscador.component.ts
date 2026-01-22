import { Component, OnInit } from '@angular/core';
import { UserServiceService } from '../../services/user-service.service';
import { User } from '../../interfaces/user';

@Component({
  selector: 'app-buscador',
  standalone: false,
  templateUrl: './buscador.component.html',
  styleUrl: './buscador.component.css',
})
export class BuscadorComponent implements OnInit {
  termino = '';
  usuarios: User[] = [];
  usuariosFiltrados: User[] = [];

  constructor(private userService: UserServiceService) {}

  ngOnInit(): void {
    this.userService.fetchUsers().then((usuarios) => {
      this.usuarios = usuarios;
      this.usuariosFiltrados = usuarios;
    });
  }

  onBuscar(termino: string) {
    let valor = termino.toLocaleLowerCase().trim();

    this.usuariosFiltrados = this.usuarios.filter((usuario) => {
      return usuario.nombre.toLocaleLowerCase().includes(valor);
    });
  }
}
