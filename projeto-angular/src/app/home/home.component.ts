import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MenuComponent } from "../menu/menu.component";
import { AuthService } from "../services/auth.service";
import { Usuario } from "../models/usuario.model";

@Component({
  selector: "app-home",
  imports: [CommonModule, FormsModule, MenuComponent],
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.css",
})
export class HomeComponent implements OnInit {
  constructor(private authService: AuthService) { }

  ngOnInit(): void {
    if (sessionStorage.getItem("auth-user")) {
      const user = sessionStorage.getItem("auth-user");
      if (user !== null) this.usuario = JSON.parse(user);
    }
  }
  usuario: Usuario | null = null;
}
