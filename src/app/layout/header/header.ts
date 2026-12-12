import { AfterViewInit, Component, viewChild } from '@angular/core';
import { Menu } from '../menu/menu';
import { MenuItem } from '../types/menu';


@Component({
  imports: [Menu],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header implements AfterViewInit {

  isHidden = false;

  menu = viewChild('menu')

  constructor() {

  }


  ngAfterViewInit() {
  }

  ngAfterViewChecked() {
    console.log(this.menu())
  }

  public menuItems: MenuItem[] = [
    { label: 'Главная', href: 'home' },
    { label: 'Номера', href: 'rooms' },
    { label: 'Рядом', href: 'location' },
    { label: 'События', href: 'events' },
    { label: 'Команда', href: 'team' },
    { label: 'Контакты', href: 'contacts' }
  ]

  addMenuItem() {
    console.log('Добавление нового пункта меню');
    this.menuItems = [...this.menuItems, { label: 'Новый пункт', href: 'new-item.html' }];
  }

  ngOnInit() {
  }

  ngDestroy() {

  }

  title = 'lorem'


  


 

}
