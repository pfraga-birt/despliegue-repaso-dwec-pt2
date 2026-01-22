import { Component, OnInit } from '@angular/core';
import { User } from '../../interfaces/user';
import { UserServiceService } from '../../services/user-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  usuarios : User[] = []
  _router : Router

  constructor(private usuarioService : UserServiceService, router : Router) {
    this._router = router;
  }


  ngOnInit(): void {
    this.usuarioService.fetchUsers().then((usuarios) => {
      this.usuarios = usuarios;
    })
  }
}
