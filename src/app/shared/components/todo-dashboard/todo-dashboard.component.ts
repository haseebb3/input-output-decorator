import { Component, inject, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { todosArr } from '../../const/todo';
import { Todo } from '../../model/todo';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit{


  private _snackBar = inject(NotificationService);
  data!: any
  constructor() { }

  ngOnInit(): void {
  }



  todoArr = todosArr;
  isInEditMode : boolean = false;

  onTodoAdd(newObj : Todo) : void{
    this.todoArr.unshift(newObj)    
  }
  sendEditObj !: Todo; 
  onEdit(editObj : Todo) : void{
    this.sendEditObj = editObj;
  }

  onUpdate(updatedTodo : Todo) : void{
    const updateIndex = this.todoArr.findIndex(t => t.id === updatedTodo.id);
    this.todoArr[updateIndex] = updatedTodo;
    this._snackBar.successMessage(`Todo with id ${updatedTodo.id} is updated successfully...`);
  }

  onDelete(deleteId : string) : void{
    const getCofirm : boolean = confirm(`Are you sure. ypu want to delete todo with id : ${deleteId}?`);
    if(!getCofirm){
      return
    }
    const deleteIndex = this.todoArr.findIndex(t => t.id === deleteId);    
    this.todoArr.splice(deleteIndex,1);
    this._snackBar.successMessage(`Todo with id ${deleteId} is deleted successfully...`);
        
  }

}
