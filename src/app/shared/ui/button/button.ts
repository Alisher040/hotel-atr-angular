import { NgClass } from '@angular/common';
import { Component, input, output } from '@angular/core';

type Severity = 'brown' | 'white' | 'yellow';


@Component({
  imports: [NgClass],
  selector: 'app-button',
  styleUrl: './button.scss',
  templateUrl: './button.html',
})
export class Button {
  severity = input<Severity>('brown');
  label = input.required<string>();

  onClick = output();

  getBackgroundButton() {
    return {
      'button--white' : this.severity() === 'white',
      'button--yellow' : this.severity() === 'yellow'
    }
  }

  onClickButton() {
    this.onClick.emit();
  }

}
