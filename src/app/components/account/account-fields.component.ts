import { Component, input } from '@angular/core';
import { ControlContainer, FormsModule, NgForm } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

import { GRADES } from '../../courses/course';
import { Student } from '../../students/types';

/** The details asked for both when signing up and when editing them later. */
@Component({
  selector: 'app-account-fields',
  standalone: true,
  imports: [FormsModule, TranslatePipe],
  // Makes these inputs part of the form around the component, so it knows when they are invalid.
  viewProviders: [{ provide: ControlContainer, useExisting: NgForm }],
  templateUrl: './account-fields.component.html',
  styleUrls: ['../../students/student-pages.css', './account.component.css'],
  styles: ':host { display: grid; gap: 18px; width: 100%; }'
})
export class AccountFieldsComponent {
  details = input.required<Student>();
  rejected = input<string[]>([]);
  readonly grades = GRADES;
}
