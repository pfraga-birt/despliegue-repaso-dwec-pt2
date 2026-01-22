import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { UserServiceService } from '../../services/user-service.service';
import { User } from '../../interfaces/user';

@Component({
  selector: 'app-usuario',
  standalone: false,
  templateUrl: './usuario.component.html',
  styleUrl: './usuario.component.css',
})
export class UsuarioComponent implements OnInit {
  constructor(
    private rutaActiva: ActivatedRoute,
    private userService: UserServiceService,
  ) {}

  id = '';
  usuario: User = {
    id: this.id,
    nombre: '',
    apellido: '',
    email: '',
    avatar: '',
  };

  ngOnInit(): void {
    this.id = this.rutaActiva.snapshot.params['id'];

    this.userService.fethUserById(this.id).then((usuario) => {
      this.usuario = usuario;
    });
  }

  submitUser() {
    this.userService.updateUser(this.id, this.usuario).then((respuesta) => {
      alert('Usuario actualizado');
      window.location.href = '/home';
    });
  }
}
