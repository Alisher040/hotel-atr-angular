import { computed, Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '[style.backgroundColor]': 'backgoundColor()',
    '(mouseenter)': 'changeColor()',
    '(mouseleave)': 'onMouseLeave()',
  }
})
export class Highlight {

  public appHighlight = input('');

  public appHighlight2 = input('');

  ngOnInit() { 
  }

  backgoundColor = computed(() => this.color() || this.appHighlight() );

  color = signal('');

  changeColor(): void {
    this.color.set('blue')
  }

  onMouseLeave(): void  {
    this.color.set(this.appHighlight())
  }



}
