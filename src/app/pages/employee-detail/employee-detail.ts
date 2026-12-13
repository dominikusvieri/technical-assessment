import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Employee } from '../../core/model/employee.model';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../core/service/employee.service';

@Component({
  imports: [CommonModule],
  selector: 'app-employee-detail',
  styleUrl: './employee-detail.css',
  templateUrl: './employee-detail.html',
})
export class EmployeeDetail {
  employee?: Employee;
  formattedSalary = '';
  formattedBirthDate = '';
  formattedDescription = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService,
  ) {}

  private formatRupiah(value: number): string {
    const fixed = value.toFixed(2).replace('.', ',');
    const [intPart, decPart] = fixed.split(',');
    const withDot = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `Rp. ${withDot},${decPart}`;
  }

  ngOnInit(): void {
    const username = this.route.snapshot.paramMap.get('username')!;
    this.employee = this.employeeService.findEmployee(username);

    if (this.employee) {
      this.formattedSalary = this.formatRupiah(this.employee.basicSalary);
      this.formattedBirthDate = new Date(this.employee.birthDate).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });
      this.formattedDescription = new Date(this.employee.description).toLocaleString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
  }

  onOk(): void {
    this.router.navigate(['/employee']);
  }
}
