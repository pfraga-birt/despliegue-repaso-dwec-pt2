import { Injectable } from '@angular/core';
import { User } from '../interfaces/user';
import { first } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserServiceService {
  API_URL = 'https://696d1578f4a79b3151807a5e.mockapi.io/users/users';

  async fetchUsers(): Promise<User[]> {
    try {
      let response = await fetch(this.API_URL);
      let data = await response.json();

      let usuarios = data.map((usuario: any) => {
        return this.convertDatatoUsers(usuario);
      });
      return usuarios;
    } catch (error) {
      console.log('ERROR AL CONSEGUIR LOS USUARIOS!');
      throw error;
    }
  }

  async fethUserById(id: string): Promise<User> {
    try {
      let response = await fetch(this.API_URL + '/' + id);
      let data = await response.json();

      let usuario = this.convertDatatoUsers(data);

      return usuario;
    } catch (error) {
      console.log('USUARIO NO ENCONTRADO');
      throw error;
    }
  }

  async updateUser(id: string, usuario: User): Promise<void> {
    let userParse = this.convertUserToData(usuario);

    try {
      let response = await fetch(this.API_URL + '/' + id, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userParse),
      });

      return response.json();
    } catch (error) {
      throw error;
    }
  }

  convertDatatoUsers(data: any): User {
    return {
      id: data.id,
      nombre: data.first_name,
      apellido: data.last_name,
      email: data.email,
      avatar: data.avatar,
    };
  }

  convertUserToData(usuario: User): any {
    return {
      first_name: usuario.nombre,
      last_name: usuario.apellido,
      email: usuario.email,
      avatar: usuario.avatar,
    };
  }
}
