import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { TodoDashboardComponent } from './shared/components/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './shared/components/todo-form/todo-form.component';
import { TodoListComponent } from './shared/components/todo-list/todo-list.component';
import { MaterialModule } from './module/module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {FormsModule} from '@angular/forms';

import {MatSnackBarModule} from "@angular/material/snack-bar";
import { MobileDashboardComponent } from './shared/components/mobile-dashboard/mobile-dashboard.component';
import { MobileCardComponent } from './shared/components/mobile-card/mobile-card.component';
import { StudentsDashboardComponent } from './shared/components/students-dashboard/students-dashboard.component';
import { StudentFormComponent } from './shared/components/student-form/student-form.component';
import { StudentTableComponent } from './shared/components/student-table/student-table.component';
import { DialogueBoxComponent } from './shared/components/dialogue-box/dialogue-box.component';
import {MatDialogModule} from "@angular/material/dialog";
import { PostDashboardComponent } from './shared/components/post-dashboard/post-dashboard.component';
import { PostCardComponent } from './shared/components/post-card/post-card.component';
import { PostFormComponent } from './shared/components/post-form/post-form.component';

import {MatCardModule} from "@angular/material/card";
import {MatDividerModule} from "@angular/material/divider";
import { PostDeleteDialogueComponent } from './shared/components/post-delete-dialogue/post-delete-dialogue.component'


@NgModule({
  declarations: [
    AppComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    TodoListComponent,
    MobileDashboardComponent,
    MobileCardComponent,
    StudentsDashboardComponent,
    StudentFormComponent,
    StudentTableComponent,
    DialogueBoxComponent,
    PostDashboardComponent,
    PostCardComponent,
    PostFormComponent,
    PostDeleteDialogueComponent
  ],
  imports: [
      BrowserModule,
      MaterialModule,
      BrowserAnimationsModule,
      FormsModule,
      MatSnackBarModule,
      MatDialogModule,
      MatCardModule,
      MatDividerModule
    ],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule { }
