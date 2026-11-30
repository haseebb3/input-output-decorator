import { Component, Input, OnInit, Output,EventEmitter } from '@angular/core';
import { Ipost } from '../../model/post-model';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostDeleteDialogueComponent } from '../post-delete-dialogue/post-delete-dialogue.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

  constructor(
    private _matDialogue : MatDialog
  ) { }

  ngOnInit(): void {
  }

  @Input() cardObj !: Ipost;
  @Output() emitDeleteId : EventEmitter<string> = new EventEmitter<string>();
  @Output() emitEditObj : EventEmitter<Ipost> = new EventEmitter<Ipost>();

  onEdit(editObj : Ipost) : void{
    this.emitEditObj.emit(editObj);
  }
  
  onDelete(delteId : string) : void{
    let matConfig = new MatDialogConfig();
    matConfig.width = "400px";
    matConfig.data = `Are you sure you want to delete post with id : ${delteId} ?`
    matConfig.disableClose = true;
    const dialogRef = this._matDialogue.open(PostDeleteDialogueComponent,matConfig);

    dialogRef.afterClosed().subscribe(res => {
      if(res){
        this.emitDeleteId.emit(delteId);
      }
    })
    
  }

}
