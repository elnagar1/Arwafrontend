import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { finalize } from 'rxjs';
import { TranslatePipe } from '@ngx-translate/core';

import { AuthService } from '../../../auth/auth.service';
import { SiteService } from '../../../site/site.service';
import { IconComponent } from '../../../icons/icon.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [IconComponent, CommonModule, RouterOutlet, RouterLink, RouterLinkActive, TranslatePipe],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  site = inject(SiteService);

  isSidebarOpen = false;

  logout() {
    // Leave even if the server can't be reached; the token expires on its own.
    this.auth.logout().pipe(finalize(() => {
      this.auth.clearSession();
      this.router.navigate(['/admin/login']);
    })).subscribe({ error: (err) => console.error('Logout request failed', err) });
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
}
