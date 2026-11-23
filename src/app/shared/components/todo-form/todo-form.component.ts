import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Todo } from '../../model/todo';
import { strict } from 'assert';
import { UuidService } from '../../services/uuid.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {


  constructor(
    private generateId : UuidService,
    private notification : NotificationService
  ) { }

  ngOnInit(): void {
  }
  @ViewChild("todoForm") todoForm!: NgForm;
  @Output() newTodoObj: EventEmitter<Todo> = new EventEmitter<Todo>()

  onTodoAdd(): void {
    if(this.todoForm.invalid){
      this.todoForm.control.markAllAsTouched();
      return;
    }
    let newTodo: Todo = this.todoForm.form.value;
    newTodo.id = this.generateId.generateId();
    this.newTodoObj.emit(newTodo);
    this.notification.successMessage(`Todo with id : ${newTodo.id} is created successfully...`);

    this.todoForm.reset()
  }
}
