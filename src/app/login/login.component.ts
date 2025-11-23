import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { AuthService } from '../services/auth/auth.service';
import { UserStorageService } from '../services/storage/user-storage.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  validateForm!: FormGroup;
  isSpinning = false;
  errorMessage: string = '';
  hasError = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notification: NzNotificationService,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.validateForm = this.fb.group({
      username: [null, [Validators.required]],
      password: [null, [Validators.required]],
      remember: [false]
    });
  }

  submitForm(): void {
    // Validar el formulario antes de enviar
    if (this.validateForm.invalid) {
      Object.keys(this.validateForm.controls).forEach(key => {
        const control = this.validateForm.get(key);
        if (control?.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity();
        }
      });
      return;
    }

    this.isSpinning = true;
    this.clearError(); // Limpiar errores previos

    this.authService.login(this.validateForm.value).subscribe(
      (res) => {
        this.isSpinning = false;
        
        if (res.userId != null) {
          console.log(res);
          const user = {
            id: res.userId,
            role: res.userRole
          }
          console.log(user);
          UserStorageService.saveUser(user);
          UserStorageService.saveToken(res.jwt);
          
          // Redirigir según el rol
          if (UserStorageService.isAdminLoggedIn()) {
            this.router.navigateByUrl('admin/dashboard');
          } else if (UserStorageService.isCustomerLoggedIn()) {
            this.router.navigateByUrl('customer/dashboard');
          }
          
          // Mostrar notificación de éxito
          this.notification.success(
            'SUCCESS',
            `Welcome back!`,
            { nzDuration: 3000 }
          );
          
        } else {
          this.showError('Username not found or incorrect password');
        }
      },
      (error) => {
        this.isSpinning = false;
        console.error('Login error:', error);
        
        // Manejar diferentes tipos de errores
        if (error.status === 401) {
          this.showError('Invalid credentials. Please verify your username and password.');
        } else if (error.status === 404) {
          this.showError('User not found. Please check your email address.');
        } else if (error.status === 0 || error.status === 500) {
          this.showError('Server error. Please try again later.');
        } else {
          this.showError('Connection error. Check your internet connection.');
        }
        
        // También mantener la notificación original de ng-zorro si lo deseas
        this.notification.error(
          'ERROR',
          `Login failed: ${error.message || 'Unknown error'}`,
          { nzDuration: 5000 }
        );
      }
    );
  }

  private showError(message: string): void {
    this.errorMessage = message;
    this.hasError = true;
    
    // Agregar clase de shake al formulario
    const formElement = document.querySelector('form');
    formElement?.classList.add('form-shake');
    
    // Agregar clase de error a los inputs
    const inputElements = document.querySelectorAll('input[nz-input]');
    inputElements.forEach(input => input.classList.add('error'));
    
    // Remover las clases después de la animación
    setTimeout(() => {
      formElement?.classList.remove('form-shake');
    }, 500);

    // Auto-eliminar el mensaje después de 8 segundos
    setTimeout(() => {
      if (this.errorMessage === message) {
        this.clearError();
      }
    }, 8000);
  }

  clearError(): void {
    this.errorMessage = '';
    this.hasError = false;
    
    // Remover clases de error de los inputs
    const inputElements = document.querySelectorAll('input[nz-input]');
    inputElements.forEach(input => input.classList.remove('error'));
  }

  // Método para limpiar error cuando el usuario empiece a escribir
  onInputChange(): void {
    if (this.hasError) {
      this.clearError();
    }
  }
}