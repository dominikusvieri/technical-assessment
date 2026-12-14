import { Injectable } from '@angular/core';
import { Employee } from '../model/employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private employee: Employee[] = this.generateDummy(100);

  private generateDummy(count: number): Employee[] {
    const firstNames = [
      'Budi',
      'Siti',
      'Agus',
      'Dewi',
      'Rudi',
      'Rina',
      'Andi',
      'Maya',
      'Eko',
      'Fitri',
      'Hendra',
      'Indah',
      'Joko',
      'Kartika',
      'Lukman',
      'Mega',
      'Nanda',
      'Oki',
      'Putri',
      'Rizky',
      'Sari',
      'Tono',
      'Umi',
      'Vina',
      'Wahyu',
      'Yuni',
      'Zaki',
      'Ayu',
      'Bayu',
      'Citra',
    ];
    const lastNames = [
      'Santoso',
      'Wijaya',
      'Kusuma',
      'Pratama',
      'Saputra',
      'Hidayat',
      'Nugroho',
      'Setiawan',
      'Rahayu',
      'Lestari',
      'Maulana',
      'Firmansyah',
      'Halim',
      'Gunawan',
      'Siregar',
      'Simanjuntak',
      'Wibowo',
      'Hartono',
      'Susanto',
      'Purnama',
      'Anggraini',
      'Permana',
      'Ramadhan',
      'Syahputra',
    ];
    const groups = [
      'Engineering',
      'HR',
      'Frontend Developer',
      'Backend Developer',
      'Sales',
      'IT Operations',
      'IT Support',
      'Legal',
      'Design',
      'Customer Service',
    ];
    const statuses = ['Active', 'Inactive', 'Probation'];
    const result: Employee[] = [];

    for (let i = 1; i <= count; i++) {
      const firstName = firstNames[i % firstNames.length];
      const lastName = lastNames[i % lastNames.length];
      const username = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}`;
      const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@company.com`;

      result.push({
        username,
        firstName,
        lastName,
        email,
        birthDate: new Date(1990 + (i % 10), i % 12, (i % 28) + 1),
        basicSalary: 5000000 + i * 100000,
        status: statuses[i % statuses.length],
        group: groups[i % groups.length],
        description: new Date(2024, i % 12, (i % 28) + 1, i % 24, i % 60),
      });
    }
    return result;
  }

  getAllEmployee():Employee[]{
    return [...this.employee]
  }

  addEmployee(person:Employee):void{
    this.employee.unshift(person)
  }

  deleteEmployee(username:string):void{
    this.employee = this.employee.filter(e=> e.username !== username)
  }

  findEmployee(username:string):Employee | undefined{
    return this.employee.find(e=> e.username === username)
  }
  updateEmployee(updatedEmployee: Employee): void {
    const index = this.employee.findIndex(employee => employee.username === updatedEmployee.username);
    if (index !== -1) {
      this.employee[index] = updatedEmployee;
    }
  }

  getGroups():string[]{
    return[
      'Engineering',
      'HR',
      'Frontend Developer',
      'Backend Developer',
      'Sales',
      'IT Operations',
      'IT Support',
      'Legal',
      'Design',
      'Customer Service',
    ]
  }
}
