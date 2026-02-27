import { Component, Inject, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule, MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSliderModule,
    MatSlideToggleModule,
    MatSelectModule,
    MatDialogModule,
    MatCardModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]   // Fixes unknown element errors
})
export class RegisterComponent {

  darkMode = false;
  maxDate = new Date(2006, 11, 31);

  skillsList = ['Angular', 'React', 'Vue', 'NodeJS', 'Svelte', 'TypeScript'];

  formdata = new FormGroup({
    fullName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.pattern('^[A-Za-z][A-Za-z0-9]{7,}$')
    ]),
    birthDate: new FormControl(null, Validators.required),
    ticketType: new FormControl('', Validators.required),
    skills: new FormControl<string[]>([], Validators.required)
  });

  constructor(private dialog: MatDialog) {}

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('dark-mode', this.darkMode);
  }

  addSkill(skill: string) {
    const skillsControl = this.formdata.get('skills') as FormControl<string[]>;
    const skills = skillsControl.value ?? [];
    if (!skills.includes(skill)) {
      skillsControl.setValue([...skills, skill]);
    }
  }

  removeSkill(skill: string) {
    const skillsControl = this.formdata.get('skills') as FormControl<string[]>;
    const skills = skillsControl.value ?? [];
    skillsControl.setValue(skills.filter(s => s !== skill));
  }

  submit() {
    if (this.formdata.valid) {
      this.dialog.open(ConfirmationDialogComponent, { data: this.formdata.value });
    }
  }
}


/* ================= DIALOG COMPONENT ================= */

@Component({
  selector: 'confirmation-dialog',
  standalone: true,
  template: `
    <h2 mat-dialog-title>Registration Successful!</h2>
    <mat-dialog-content>
      <p>Thank you {{ data.fullName }} for registering.</p>
      <p>Email: {{ data.email }}</p>
      <p>Ticket Type: {{ data.ticketType }}</p>
      <p>Skills: {{ data.skills.join(', ') }}</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-raised-button color="primary" (click)="close()">Close</button>
    </mat-dialog-actions>
  `,
  imports: [CommonModule, MatDialogModule, MatButtonModule]
})
export class ConfirmationDialogComponent {
  constructor(
    private dialogRef: MatDialogRef<ConfirmationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}
  close() {
    this.dialogRef.close();
  }
}