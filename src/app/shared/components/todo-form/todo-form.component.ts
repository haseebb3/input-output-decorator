import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Todo } from '../../model/todo';
import { UuidService } from '../../services/uuid.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {

  @Input() getEditObj !: Todo;

  constructor(
    private generateId: UuidService,
    private notification: NotificationService
  ) { }

  ngOnInit(): void {
  }
  isInEditMode: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    const editObj: Todo = changes['getEditObj'].currentValue
    if (!!editObj) {
      this.isInEditMode = true
      this.todoForm.form.patchValue(editObj);
    }
  }

  @ViewChild("todoForm") todoForm!: NgForm;
  @Output() newTodoObj: EventEmitter<Todo> = new EventEmitter<Todo>();
  @Output() updatedObj: EventEmitter<Todo> = new EventEmitter<Todo>();

  onTodoAdd(): void {
    if (this.todoForm.invalid) {
      this.todoForm.control.markAllAsTouched();
      return;
    }
    let newTodo: Todo = this.todoForm.form.value;
    newTodo.id = this.generateId.generateId();
    this.newTodoObj.emit(newTodo);
    this.notification.successMessage(`Todo with id : ${newTodo.id} is created successfully...`);

    this.todoForm.reset()
  }

  onUpdate(): void {
    const updatedObj: Todo = this.todoForm.value;
    updatedObj.id = this.getEditObj.id;
    this.updatedObj.emit(updatedObj);
    this.isInEditMode = false
    this.todoForm.reset()
  }
}
