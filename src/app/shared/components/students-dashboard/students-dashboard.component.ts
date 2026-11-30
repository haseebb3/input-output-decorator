import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../model/studentModel';
import { students } from '../../const/student';

@Component({
  selector: 'app-students-dashboard',
  templateUrl: './students-dashboard.component.html',
  styleUrls: ['./students-dashboard.component.scss']
})
export class StudentsDashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  studentsArr : Istudent[] = students;
  

}
