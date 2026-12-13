import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { EmployeeService } from '../../core/service/employee.service';
import { Router } from '@angular/router';

@Component({
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  selector: 'app-employee-add',
  styleUrl: './employee-add.css',
  templateUrl: './employee-add.html',
})
export class EmployeeAdd {
  form: FormGroup;
  groups: string[] = [];
  filteredGroups: string[] = [];
  groupSearch = '';
  showGroupDropdown = false;
  maxDateStr: string;
  maxDateTimeStr: string;

  constructor(
    private formBuilder: FormBuilder,
    private employeeService: EmployeeService,
    private router: Router,
  ) {
    const today = new Date();
    this.maxDateStr = today.toISOString().slice(0, 10);
    this.maxDateTimeStr = today.toISOString().slice(0, 16);

    this.groups = this.employeeService.getGroups();
    this.filteredGroups = [...this.groups];

    this.form = this.formBuilder.group({
      username: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      birthDate: ['', Validators.required],
      basicSalary: [null, [Validators.required, Validators.min(0)]],
      status: ['', Validators.required],
      group: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

  onGroupSearch(): void {
    this.filteredGroups = this.groups.filter((group) =>
      group.toLowerCase().includes(this.groupSearch.toLowerCase()),
    );
    this.showGroupDropdown = true;
  }

  selectGroup(group: string): void {
    this.form.patchValue({ group: group });
    this.groupSearch = group;
    this.showGroupDropdown = false;
  }

  onBirthDateChange(): void {
    const value = this.form.get('birthDate')?.value;
    if (value && value > this.maxDateStr) {
      this.form.patchValue({ birthDate: this.maxDateStr });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.value;
    const employee = {
      username: value.username,
      firstName: value.firstName,
      lastName: value.lastName,
      email: value.email,
      birthDate: new Date(value.birthDate),
      basicSalary: Number(value.basicSalary),
      status: value.status,
      group: value.group,
      description: new Date(value.description),
    };
    this.employeeService.addEmployee(employee);
    this.router.navigate(['/employee']);
  }

  onCancel(): void {
    this.router.navigate(['/employee']);
  }

  invalid(value: string): boolean {
    const form = this.form.get(value);
    return !!form && form.invalid && (form.touched || form.dirty);
  }
}
