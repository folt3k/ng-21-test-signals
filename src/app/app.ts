import { ChangeDetectorRef, Component, effect, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Field, form, minLength, required, validate, validateHttp } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { Counter } from './components/counter/counter';

interface LoginFormValues {
  email: string;
  password: string;
  age: number;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Field, JsonPipe, Counter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  loginFormModel = signal<LoginFormValues>({
    email: '',
    password: '',
    age: 0,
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
    validate(schemaPath.age, ({ value }) => {
      if (value() < 18) {
        return {
          kind: 'tooYoung',
          message: 'Jesteś zbyt młody.§',
        };
      }

      return null;
    });
    // validateHttp(schemaPath.email, {
    //   request: ({ value }) => `https://jsonplaceholder.typicode.com/posts/${value()}`,
    //   onSuccess: (response: any) => {
    //     if (response.id === 1) {
    //       return {
    //         kind: 'usernameTaken',
    //         message: 'Username is already taken',
    //       };
    //     }
    //     return null;
    //   },
    //   onError: (error) => ({
    //     kind: 'networkError',
    //     message: 'Could not verify username availability',
    //   }),
    // });
  });

  constructor() {
    effect(() => {
      console.log(this.loginForm().value());
    });
  }
}
