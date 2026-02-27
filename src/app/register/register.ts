import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';

import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSliderModule } from '@angular/material/slider';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatCardModule } from '@angular/material/card';
import { MatBottomSheetModule, MatBottomSheet, MatBottomSheetRef, MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatSliderModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatBadgeModule,
    MatCardModule,
    MatBottomSheetModule
  ]
})
export class RegisterComponent {

  constructor(private bottomSheet: MatBottomSheet) {}

  hidden = false;
  minSkillLevel = 1;
  maxSkillLevel = 10;
  submitted = false;

  userName = '';
  email = '';
  password = '';
  gender = '';
  birthDate!: Date;
  address = '';
  angularSkillLevel = 5;

  formdata = new FormGroup({
    userName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
    gender: new FormControl('', Validators.required),
    birthDate: new FormControl(null, Validators.required),
    address: new FormControl(''),
    angularSkillLevel: new FormControl(5)
  });

  toggleBadgeVisibility() {
    this.hidden = !this.hidden;
  }

  openBottomSheet() {
    const ref = this.bottomSheet.open(ShareSheetComponent, {
      ariaLabel: 'File options',
      data: {
        title: 'File Received',
        message: 'You received cat-picture.jpeg'
      }
    });

    ref.afterDismissed().subscribe(() => {
      console.log('Bottom sheet dismissed');
    });
  }

  onClickSubmit(data: any) {
    this.submitted = true;

    this.userName = data.userName;
    this.email = data.email;
    this.password = data.password;
    this.gender = data.gender;
    this.birthDate = data.birthDate;
    this.address = data.address;
    this.angularSkillLevel = data.angularSkillLevel;

    if (this.formdata.valid) {
      console.log("Form Submitted!", this.formdata.value);
    } else {
      console.log("Form not valid");
    }
  }
}


/* ================= BOTTOM SHEET COMPONENT ================= */

@Component({
  selector: 'app-share-sheet',
  standalone: true,
  template: `
    <div style="padding:20px">
      <h3>{{ data.title }}</h3>
      <p>{{ data.message }}</p>

      <button mat-raised-button color="primary" (click)="close()">
        Close
      </button>
    </div>
  `,
  imports: [CommonModule, MatButtonModule]
})
export class ShareSheetComponent {

  constructor(
    private bottomSheetRef: MatBottomSheetRef<ShareSheetComponent>,
    @Inject(MAT_BOTTOM_SHEET_DATA) public data: any
  ) {}

  close() {
    this.bottomSheetRef.dismiss();
  }
}