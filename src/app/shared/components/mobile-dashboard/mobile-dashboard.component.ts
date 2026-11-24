import { Component, Input, OnInit } from '@angular/core';
import { mobilesArray } from '../../const/mobile';

@Component({
  selector: 'app-mobile-dashboard',
  templateUrl: './mobile-dashboard.component.html',
  styleUrls: ['./mobile-dashboard.component.scss']
})
export class MobileDashboardComponent implements OnInit {
 
  constructor() { }

  ngOnInit(): void {
  }

  mobilesArray = mobilesArray;


}
