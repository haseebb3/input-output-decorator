import { Component, inject, OnInit } from '@angular/core';
import { postArr } from '../../const/posts-data';
import { Ipost } from '../../model/post-model';
import { UuidService } from '../../services/uuid.service';
import { NotificationService } from '../../services/notification.service';
import { delimiter } from 'path';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  constructor() { }
  private _snackBar = inject(NotificationService)

  ngOnInit(): void {
  }

  trackById(index: number, item: any): number {
    return item.id; // Unique identifier
  }
  postArr = postArr;

  onPostAdd(newPost: Ipost): void {
    postArr.unshift(newPost);
    this._snackBar.successMessage(`Post with id : ${newPost.id}`)
  }

  editObj !: Ipost;
  onEdit(editObj : Ipost) : void{
    this.editObj = editObj;
  }
  onDelete(dltId: string): void {
    const deleteIndex = postArr.findIndex(p => p.id === dltId);
    postArr.splice(deleteIndex, 1);
    this._snackBar.successMessage(`Post with id : ${dltId} is deleted successfully...`);
  }

  onUpdate(updatedObj : Ipost) : void{
    const updateIndex : number = postArr.findIndex(p => p.id === updatedObj.id);
    postArr[updateIndex] = updatedObj;
    this._snackBar.successMessage(`Post with id : ${updatedObj.id} is updated successfully...`);
  }

}
