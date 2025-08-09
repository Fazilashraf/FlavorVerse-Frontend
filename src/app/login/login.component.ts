import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, HeaderComponent, FooterComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm: FormGroup

  constructor(private router: Router, private fb: FormBuilder, private api: ApiService, private route: Router) {
    this.loginForm = this.fb.group({
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.pattern("[a-zA-Z0-9 ]*")]]
    })
  }

  login() {
    if (this.loginForm.valid) {

      let email = this.loginForm.value.email;
      let password = this.loginForm.value.password;

      this.api.loginAPI({ email, password }).subscribe({
        next: (res: any) => {
          console.log(res);
          Swal.fire({
            title: 'Success!',
            text: 'Login Successful',
            icon: 'success',
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
          });
          sessionStorage.setItem("user", JSON.stringify(res.existingUser))
          sessionStorage.setItem("token", res.token)
          this.loginForm.reset()
          setTimeout(() => {
            if (res.existingUser.role == "User") {
              this.router.navigateByUrl('/').then(() => {
                window.location.reload();
              });
            } else {
              this.route.navigateByUrl('admin');
            }
          }, 2000); 

        },
        error: (err: any) => {
          console.log(err);
          alert(err.error)
        }
      })
    }
    else {
      alert("Invalid Form")
    }
  }

  registerPage() {
    this.router.navigate(['/register'])
  }

}
