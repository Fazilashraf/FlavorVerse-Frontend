import { Component } from '@angular/core';
import { Form, FormBuilder, FormControlDirective, FormControlOptions, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, HeaderComponent, FooterComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  testimonyForm: FormGroup

  constructor(private fb: FormBuilder, private api: ApiService) {
    this.testimonyForm = this.fb.group({
      name: ["", [Validators.required, Validators.pattern("[a-zA-Z ]*")]],
      email: ["", [Validators.required, Validators.email]],
      message: ["", [Validators.required, Validators.pattern("[a-zA-Z ]*")]]
    })
  }

  //Control Passes through HTML
  addTestimony() {
    if (this.testimonyForm.valid) {
      let name = this.testimonyForm.value.name;
      let email = this.testimonyForm.value.email;
      let message = this.testimonyForm.value.message;
      this.api.addTestimonyAPI({ name, email, message }).subscribe({
        next: (res: any) => {
          console.log(res);
          Swal.fire({
            title: 'Success!',
            text: 'Thank You For Your Valuable Feedback',
            icon: 'success',
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
          });
        },
        error: (err: any) => {
          console.log(err);
        }
      })
    }
    else {
      Swal.fire({
        title: 'error!',
        text: 'Invalid Form',
        icon: 'error',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false
      });
    }
  }

}
