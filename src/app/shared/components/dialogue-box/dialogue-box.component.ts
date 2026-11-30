import { Component, Inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-dialogue-box',
  templateUrl: './dialogue-box.component.html',
  styleUrls: ['./dialogue-box.component.scss']
})
export class DialogueBoxComponent implements OnInit {
 

  removeMag !: string
  constructor(private _matRef : MatDialogRef<DialogueBoxComponent>,@Inject(MAT_DIALOG_DATA) data : string) { 

    this.removeMag = data
  }

  ngOnInit(): void {
  }


  onClose(flag : boolean){
    this._matRef.close(flag)
  }


}
