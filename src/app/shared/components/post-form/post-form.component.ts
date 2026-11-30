import { Component, inject, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from '../../model/post-model';
import { EventEmitter } from '@angular/core';
import { UuidService } from '../../services/uuid.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit, OnChanges {

  constructor() { }

  ngOnInit(): void {
  }

  private _uuid = inject(UuidService)
  isInEditMode: boolean = false;
  @ViewChild('postForm') postForm !: NgForm;
  @Output() emitNewPost: EventEmitter<Ipost> = new EventEmitter<Ipost>();
  @Input() editObj !: Ipost;
  @Output() updatedObj : EventEmitter<Ipost> = new EventEmitter<Ipost>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editObj'] && changes['editObj'].currentValue) {
      this.isInEditMode = true;
      this.postForm.form.patchValue(changes['editObj'].currentValue)
    }
  }

  onUpdate() : void{
    if(this.postForm.valid){
      const udpatedObj = {...this.postForm.form.value, id : this.editObj.id};
      this.isInEditMode = false;
      this.postForm.reset();
      this.updatedObj.emit(udpatedObj);
    }
  }

  onPostAdd() {
    if (this.postForm.invalid) {
      this.postForm.form.markAllAsTouched();
    } else {
      const newPostObj = this.postForm.form.value;
      newPostObj.id = this._uuid.generateId();
      this.postForm.reset();
      this.emitNewPost.emit(newPostObj);
    }
  }

}
