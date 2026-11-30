import { Component, Input, OnInit } from '@angular/core';
import { Istudent } from '../../model/studentModel';
import { DialogueBoxComponent } from '../dialogue-box/dialogue-box.component';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {
  @Input() studentsArr: Istudent[] = [];

  constructor(
    private matDialogue: MatDialog,
  
  ) { }

  ngOnInit(): void {
  }



  onDelete(id: string) {
    //step-1 Create config object and do configuration
    let config = new MatDialogConfig();
    config.disableClose = true;
    config.data = `Are toy sure to remove the student with id ${id}...?`;
    config.width = '450px';

    let _matRef = this.matDialogue.open(DialogueBoxComponent, config);
    _matRef.afterClosed().subscribe((flag) =>{
      if(flag){
        
      }
    })

  }


}
