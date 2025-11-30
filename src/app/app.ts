import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Field, form, minLength, required, validate } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

interface LoginFormValues {
  email: string;
  password: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Field, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  loginFormModel = signal<LoginFormValues>({
    email: '',
    password: '',
  });
  loginForm = form(this.loginFormModel, (schemaPath) => {
    required(schemaPath.email, { message: 'Pole email jest wymagane. ' });
    minLength(schemaPath.email, 5, { message: 'Pole jest zbyt krótke.' });
    required(schemaPath.password, { message: 'Pole hasło jest wymagane. ' });
    validate(schemaPath.password, ({ value }) => {
      if (value().includes('a')) {
        return {
          kind: 'forbiddenALetter',
          message: 'To pole nie może zawierać litery "A"',
        };
      }

      return null;
    });
  });
}
