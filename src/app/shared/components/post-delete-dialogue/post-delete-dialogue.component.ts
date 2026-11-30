import { Component, Inject, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-post-delete-dialogue',
  templateUrl: './post-delete-dialogue.component.html',
  styleUrls: ['./post-delete-dialogue.component.scss']
})
export class PostDeleteDialogueComponent implements OnInit {

  constructor(
    @Inject(MAT_DIALOG_DATA) public data : string,
    private _matDilRef : MatDialogRef<PostDeleteDialogueComponent>
  ) { }

  ngOnInit(): void {
  }

  onClose(confirm : boolean){
    this._matDilRef.close(confirm);
  }

}
