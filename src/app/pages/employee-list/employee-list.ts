import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../core/model/employee.model';
import { EmployeeService } from '../../core/service/employee.service';
import { Router } from '@angular/router';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList implements OnInit {
  allEmployee: Employee[] = [];
  filtered: Employee[] = [];
  paged: Employee[] = [];
  groups: string[] = [];

  searchUsername = '';
  searchGroup = '';

  sortColumn: keyof Employee = 'username';
  sortDirection: 'asc' | 'desc' = 'asc';

  page = 1;
  pageSize = 10;

  toast = { show: false, message: '', type: '' };

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.allEmployee = this.employeeService.getAllEmployee();
    this.groups = this.employeeService.getGroups();

    const saved = localStorage.getItem('employeeSearchState');
    console.log('saved', saved);
    if (saved) {
      const s = JSON.parse(saved);
      this.searchUsername = s.searchUsername ?? '';
      this.searchGroup = s.searchGroup ?? '';
      this.page = s.page ?? 1;
      this.pageSize = s.pageSize ?? 10;
      this.sortColumn = s.sortColumn ?? 'username';
      this.sortDirection = s.sortDirection ?? 'asc';
      localStorage.removeItem('employeeSearchState');
    }
    this.applyFilter();
  }

  applyFilter(): void {
    this.filtered = this.allEmployee.filter((e) => {
      const matchEmp = this.searchUsername
        ? e.username.toLowerCase().includes(this.searchUsername.toLowerCase())
        : true;
      const matchGroup = this.searchGroup ? e.group === this.searchGroup : true;
      return matchEmp && matchGroup;
    });
    this.applySort();
  }

  applySort(): void {
    this.filtered.sort((a, b) => {
      const va = a[this.sortColumn];
      const vb = b[this.sortColumn];
      if (va < vb) {
        return this.sortDirection === 'asc' ? -1 : 1;
      }
      if (va > vb) {
        return this.sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });
    this.applyPaging();
  }

  applyPaging(): void {
    const start = (this.page - 1) * this.pageSize;
    this.paged = this.filtered.slice(start, start + this.pageSize);
  }

  onSort(col: keyof Employee): void {
    if (this.sortColumn === col) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = col;
      this.sortDirection = 'asc';
    }
    this.applySort();
  }
  get totalPages(): number {
    return Math.ceil(this.filtered.length / this.pageSize) || 1;
  }

  onPageChange(pages: number): void {
    if (pages < 1 || pages > this.totalPages) return;
    this.page = pages;
    this.applyPaging();
  }

  onPageSizeChanged(): void {
    this.page = -1;
    this.applyPaging();
  }

  get pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  onAddEmployee():void{
    this.router.navigate(['employee/add'])
  }

  showToast(message:string, type:'warning'|'danger'):void{
    this.toast = {show:true, message, type}
    setTimeout(()=>(this.toast.show = false), 2500)
  }

  onEditEmployee(employee:Employee):void{
    this.router.navigate(['/employee/edit', employee.username]);
  }

  onDeleteEmployee(employee:Employee):void{
    if(confirm(`Delete ${employee.username} ?`)){
      this.employeeService.deleteEmployee(employee.username)
      this.allEmployee = this.employeeService.getAllEmployee()
      this.applyFilter()
      this.showToast(`Deleted ${employee.username}`, 'danger')
    }
  }

  onRowClick(employee:Employee):void{
    localStorage.setItem('employeeSearchState', JSON.stringify({
      searchUsername: this.searchUsername,
      searchGroup: this.searchGroup,
      page: this.page,
      pageSize: this.pageSize,
      sortColumn: this.sortColumn,
      sortDirection: this.sortDirection
    }))
    this.router.navigate(['/employee', employee.username])
  }

  trackByUsername(_:number, employee:Employee):string{
    return employee.username
  }
}
