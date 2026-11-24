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
import { MobileCardComponent } from './shared/components/mobile-card/mobile-card.component'


@NgModule({
  declarations: [
    AppComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    TodoListComponent,
    MobileDashboardComponent,
    MobileCardComponent
  ],
  imports: [
      BrowserModule,
      MaterialModule,
      BrowserAnimationsModule,
      FormsModule,
      MatSnackBarModule
    ],
    providers: [],
    bootstrap: [AppComponent]
})
export class AppModule { }
