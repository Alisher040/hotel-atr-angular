import { CommonModule } from '@angular/common';
import { AfterContentChecked, AfterContentInit, AfterViewInit, Component, DoCheck, HostBinding, Input, OnChanges, OnInit, SimpleChanges, ViewEncapsulation } from '@angular/core';
import { MenuItem } from '../types/menu';
import { RouterLink } from '@angular/router';

@Component({
  imports: [
    CommonModule,
    RouterLink
  ],
  selector: 'app-menu',
  styleUrl: './menu.scss',
  templateUrl: './menu.html',
})
export class Menu implements OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked{

  @Input()
  menuItems: MenuItem[] = [];

  @HostBinding('class.header__navigation') 
  public hostClass = false;

  constructor() { 
    console.log('constructor')
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log(changes)
  }

  ngAfterContentInit() {
    console.log('ngAfterContentInit')
  }

  ngAfterContentChecked() {
    console.log('ngAfterContentChecked')
  }

  ngOnDestroy() {
    console.log('ngOnDestroy')
  }





  ngDoCheck() { 
    console.log('ngDoCheck')
  }

  ngOnInit() {
    console.log('ngOnInit')
  }

}
