import { Component, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter implements FormValueControl<number> {
  public value = model<number>(0);
  public touched = model<boolean>(false);

  inc(): void {
    this.value.update((v) => v + 1);
    this.touched.set(true);
  }

  dec(): void {
    this.value.update((v) => v - 1);
    this.touched.set(true);
  }
}
