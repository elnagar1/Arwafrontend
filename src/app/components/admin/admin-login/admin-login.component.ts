import { Component, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { AuthService } from '../../../auth/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  username = '';
  password = '';
  loading = false;
  error = '';

  submit() {
    this.loading = true;
    this.error = '';

    this.auth.login(this.username, this.password).subscribe({
      next: () => this.router.navigateByUrl(this.route.snapshot.queryParamMap.get('returnUrl') ?? '/admin'),
      error: (err: HttpErrorResponse) => {
        this.loading = false;
        this.error = this.messageFor(err.status);
      }
    });
  }

  private messageFor(status: number): string {
    switch (status) {
      case 401:
        return 'اسم المستخدم أو كلمة المرور غير صحيحة';
      case 429:
        return 'محاولات كثيرة، انتظر دقيقة ثم حاول مرة أخرى';
      default:
        return 'تعذر الاتصال بالخادم، حاول مرة أخرى';
    }
  }
}
