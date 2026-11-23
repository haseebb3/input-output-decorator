import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { Todo } from '../../model/todo';
import { todosArr } from '../../const/todo';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  @Output() deleteId : EventEmitter<string> = new EventEmitter<string>();
  @Output() editObj : EventEmitter<Todo> = new EventEmitter<Todo>();
  
  constructor(
    private snackBar : NotificationService
  ) { }


  ngOnInit(): void {
  }

  @Input() todos : Todo[] = [];

  onEdit(editObj : Todo) : void{
    return this.snackBar.successMessage(`Edit and update are pending plz visit tomorrow :)`)

    this.editObj.emit({...editObj});
  }
  onDelete(id : string) : void{
    this.deleteId.emit(id)
  }
}
