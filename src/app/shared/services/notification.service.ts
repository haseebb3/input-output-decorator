import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor(
    private snackBar : MatSnackBar
  ) { }

  successMessage(msg : string) : void{
    this.snackBar.open(msg, "Close", {
        verticalPosition : "top",
        horizontalPosition : "left",
        duration : 3000
    })
  }
 errorMessage(msg : string) : void{
    this.snackBar.open(msg, "Close", {
        verticalPosition : "top",
        horizontalPosition : "left",
        duration : 3000
    })
  }
}
