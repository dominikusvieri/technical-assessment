import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/service/auth.service';
import { Router } from '@angular/router';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  form:FormGroup
  errorMessage = ''

  constructor(private formBuilder:FormBuilder, private auth:AuthService, private router:Router){
    this.form = this.formBuilder.group({
      username:['', Validators.required],
      password:['', Validators.required]
    })
  }

  onLogin():void{
    if(this.form.invalid){
      this.errorMessage = 'Username dan Password wajib diisi'
    }
    const{username, password} = this.form.value
    if(this.auth.login(username, password)){
      this.router.navigate(['/employee'])
    } else{
      this.errorMessage = 'Username atau Password salah'
    }
  }
}
