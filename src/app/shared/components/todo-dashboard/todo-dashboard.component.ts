import { Component, OnInit } from '@angular/core';
import { todosArr } from '../../const/todo';
import { Todo } from '../../model/todo';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  data!: any
  constructor() { }

  ngOnInit(): void {
  }

  todoArr = todosArr;
  isInEditMode : boolean = false;

  onTodoAdd(newObj : Todo) : void{
    this.todoArr.unshift(newObj)    
  }

  onDelete(deleteId : string) : void{
    const getCofirm : boolean = confirm(`Are you sure. ypu want to delete todo with id : ${deleteId}?`);
    if(!getCofirm){
      return alert(`Delete process terminated!!!`)
    }
    const deleteIndex = this.todoArr.findIndex(t => t.id === deleteId);    
    this.todoArr.splice(deleteIndex,1);
    
  }

}
