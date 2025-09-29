import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { Component, signal } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { FormsModule } from "@angular/forms";
import { AuthService } from "../services/auth.service";

@Component({
  selector: "app-login",
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    FormsModule,
  ],
  templateUrl: "./login.component.html",
  styleUrl: "./login.component.css",
})
export class LoginComponent {
  usuario = {
    nome: "",
    senha: "",
  };
  dataAtual = new Date();

  constructor(
    private authService: AuthService,
    private router: Router,
  ) { }
  errorMessage: string | null = null;
  hide = signal(true);

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  login() {
    // if (this.usuario.nome !== "admin" || this.usuario.senha !== "123456") {
    //   alert("Nome ou senha Invalidos");
    // } else {
    //   this.router.navigate(["/home"]);
    // }

    this.errorMessage = null;
    this.authService.login(this.usuario).subscribe({
      // Caso o usuario consiga fazer login
      next: (response) => {
        console.log("Parabens, conseguiu logar.");
        this.router.navigate(["/home"]);
      },
      // Problema com login
      error: (err) => {
        console.log("Falha ao inicar sessao.");
      },
    });
  }
}
