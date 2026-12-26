import { Routes } from '@angular/router';
import { LandingComponent } from './components/landing/landing.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CourseListComponent } from './components/course-list/course-list.component';
import { VideoPlayerComponent } from './components/video-player/video-player.component';
import { StudentToolsComponent } from './components/student-tools/student-tools.component';
import { TextbookComponent } from './components/textbook/textbook.component';
import { AdminLayoutComponent } from './components/admin/admin-layout/admin-layout.component';
import { AdminVideosComponent } from './components/admin/admin-videos/admin-videos.component';
import { AdminSettingsComponent } from './components/admin/admin-settings/admin-settings.component';
import { AdminLoginComponent } from './components/admin/admin-login/admin-login.component';
import { adminGuard } from './auth/auth.guard';

export const routes: Routes = [
    { path: '', component: LandingComponent },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'courses', component: CourseListComponent },
    { path: 'videos/:id', component: VideoPlayerComponent },
    { path: 'lesson/:id', loadComponent: () => import('./components/lesson/lesson.component').then((m) => m.LessonComponent) },
    { path: 'book', loadComponent: () => import('./components/booking/booking.component').then((m) => m.BookingComponent) },
    { path: 'tools', component: StudentToolsComponent },
    { path: 'textbook', component: TextbookComponent },
    { path: 'glossary', loadComponent: () => import('./components/glossary/glossary.component').then((m) => m.GlossaryComponent) },
    
    // Admin Routes
    { path: 'admin/login', component: AdminLoginComponent },
    { 
        path: 'admin', 
        component: AdminLayoutComponent,
        canActivateChild: [adminGuard],
        children: [
            { path: '', redirectTo: 'videos', pathMatch: 'full' },
            { path: 'videos', component: AdminVideosComponent },
            { path: 'groups', loadComponent: () => import('./components/admin/admin-groups/admin-groups.component').then((m) => m.AdminGroupsComponent) },
            { path: 'bookings', loadComponent: () => import('./components/admin/admin-bookings/admin-bookings.component').then((m) => m.AdminBookingsComponent) },
            { path: 'settings', component: AdminSettingsComponent }
        ]
    }
];
