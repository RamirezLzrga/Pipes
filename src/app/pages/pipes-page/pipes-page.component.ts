import { JsonPipe, UpperCasePipe, LowerCasePipe, DatePipe, DecimalPipe, CurrencyPipe, PercentPipe  } from '@angular/common';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-pipes-page',
  imports: [UpperCasePipe, LowerCasePipe, JsonPipe, DatePipe, DecimalPipe, PercentPipe, CurrencyPipe],
  templateUrl: './pipes-page.component.html',
})
export class PipesPageComponent { 

  firstName = signal("john");
  lastName = signal("DOE");

  user = signal({
    firstName: this.firstName(),
    lastName: this.lastName(),
    age: 35,
    email: "john.doe@example.com"
  });

  currentDate = signal(new Date());
  bithDate = signal(new Date(2004, 1,31));

  price = signal(1234.567);
  percent = signal(0.259);




}

