import { Routes } from '@angular/router';
import { LandingComponent } from './components/landing/landing.component';
import { CourseListComponent } from './components/course-list/course-list.component';
import { TextbookComponent } from './components/textbook/textbook.component';
import { AdminLayoutComponent } from './components/admin/admin-layout/admin-layout.component';
import { AdminVideosComponent } from './components/admin/admin-videos/admin-videos.component';
import { AdminSettingsComponent } from './components/admin/admin-settings/admin-settings.component';
import { AdminLoginComponent } from './components/admin/admin-login/admin-login.component';
import { adminGuard } from './auth/auth.guard';
import { lessonRedirectGuard } from './courses/lesson-redirect.guard';

export const routes: Routes = [
    { path: '', component: LandingComponent },
    { path: 'dashboard', redirectTo: 'admin', pathMatch: 'full' },
    { path: 'courses', component: CourseListComponent },
    { path: 'courses/:id', loadComponent: () => import('./components/course-detail/course-detail.component').then((m) => m.CourseDetailComponent) },
    { path: 'videos/:id', component: CourseListComponent, canActivate: [lessonRedirectGuard] },
    { path: 'lesson/:id', loadComponent: () => import('./components/lesson/lesson.component').then((m) => m.LessonComponent) },
    { path: 'book', loadComponent: () => import('./components/booking/booking.component').then((m) => m.BookingComponent) },
    { path: 'tools', loadComponent: () => import('./components/student-tools/student-tools.component').then((m) => m.StudentToolsComponent) },
    { path: 'textbook', component: TextbookComponent },
    { path: 'glossary', loadComponent: () => import('./components/glossary/glossary.component').then((m) => m.GlossaryComponent) },
    { path: 'exams', loadComponent: () => import('./components/exams/exams.component').then((m) => m.ExamsComponent) },
    { path: 'attempt/:id', loadComponent: () => import('./components/attempt/attempt.component').then((m) => m.AttemptComponent) },
    { path: 'challenge', loadComponent: () => import('./components/challenge/challenge.component').then((m) => m.ChallengeComponent) },
    { path: 'progress', loadComponent: () => import('./components/progress/progress.component').then((m) => m.ProgressComponent) },
    { path: 'account', loadComponent: () => import('./components/account/account.component').then((m) => m.AccountComponent) },
    { path: 'privacy', loadComponent: () => import('./components/privacy/privacy.component').then((m) => m.PrivacyComponent) },
    
    // Admin Routes
    { path: 'admin/login', component: AdminLoginComponent },
    { 
        path: 'admin', 
        component: AdminLayoutComponent,
        canActivateChild: [adminGuard],
        children: [
            { path: '', redirectTo: 'videos', pathMatch: 'full' },
            { path: 'videos', component: AdminVideosComponent },
            { path: 'courses', loadComponent: () => import('./components/admin/admin-courses/admin-courses.component').then((m) => m.AdminCoursesComponent) },
            { path: 'groups', loadComponent: () => import('./components/admin/admin-groups/admin-groups.component').then((m) => m.AdminGroupsComponent) },
            { path: 'bookings', loadComponent: () => import('./components/admin/admin-bookings/admin-bookings.component').then((m) => m.AdminBookingsComponent) },
            { path: 'questions', loadComponent: () => import('./components/admin/admin-questions/admin-questions.component').then((m) => m.AdminQuestionsComponent) },
            { path: 'exams', loadComponent: () => import('./components/admin/admin-exams/admin-exams.component').then((m) => m.AdminExamsComponent) },
            { path: 'students', loadComponent: () => import('./components/admin/admin-students/admin-students.component').then((m) => m.AdminStudentsComponent) },
            { path: 'students/:id', loadComponent: () => import('./components/admin/admin-student/admin-student.component').then((m) => m.AdminStudentComponent) },
            { path: 'classroom', loadComponent: () => import('./components/admin/admin-classroom/admin-classroom.component').then((m) => m.AdminClassroomComponent) },
            { path: 'settings', component: AdminSettingsComponent }
        ]
    }
];
