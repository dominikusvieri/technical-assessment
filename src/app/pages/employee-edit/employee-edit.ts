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
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  selector: 'app-employee-edit',
  styleUrl: './employee-edit.css',
  templateUrl: './employee-edit.html',
})
export class EmployeeEdit {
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
    private route: ActivatedRoute,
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

  ngOnInit(): void {
    const username = this.route.snapshot.paramMap.get('username')!;
    const employee = this.employeeService.findEmployee(username);

    if (employee) {
      this.form.patchValue({
        username: employee.username,
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
        birthDate: new Date(employee.birthDate).toISOString().slice(0, 10),
        basicSalary: employee.basicSalary,
        status: employee.status,
        group: employee.group,
        description: new Date(employee.description).toISOString().slice(0, 16),
      });
      this.groupSearch = employee.group;
    } else {
      this.router.navigate(['/employee']);
    }
  }

  onGroupSearch(): void {
    this.filteredGroups = this.groups.filter((group) =>
      group.toLowerCase().includes(this.groupSearch.toLowerCase()),
    );
    this.showGroupDropdown = true;
  }

  selectGroup(group:string): void {
    this.form.patchValue({ group: group });
    this.groupSearch = group;
    this.showGroupDropdown = false;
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
      description: new Date(value.description)
    };
    this.employeeService.updateEmployee(employee);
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
