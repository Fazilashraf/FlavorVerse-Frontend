import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, HeaderComponent, FooterComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  registerForm: FormGroup

  constructor(private router: Router, private fb: FormBuilder, private api: ApiService, private route: Router) {
    this.registerForm = this.fb.group({
      username: ["", [Validators.required, Validators.pattern("[a-zA-Z ]*")]],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.pattern("[a-zA-Z0-9 ]*")]]
    })
  }

  //Control Passes through HTML
  register() {
    if (this.registerForm.valid) {

      let username = this.registerForm.value.username;
      let email = this.registerForm.value.email;
      let password = this.registerForm.value.password;

      this.api.registerAPI({ username, email, password }).subscribe({
        next: (res: any) => {
          console.log(res);
          Swal.fire({
            title: 'Success!',
            text: 'Register Successful',
            icon: 'success',
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
          });
          this.route.navigateByUrl('/login')
        },
        error: (err: any) => {
          console.log(err);
        }
      })
    }
    else {
      Swal.fire({
        title: 'Error!',
        text: 'Invalid Form',
        icon: 'error',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false
      });
    }
  }

  loginPage() {
    this.router.navigate(['/login'])
  }

}
