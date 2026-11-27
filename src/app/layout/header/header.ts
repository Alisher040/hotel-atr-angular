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
    console.log(this.menu())

  }


  ngAfterViewInit() {
    console.log(this.menu())
  }

  ngAfterViewChecked() {
    console.log(this.menu())
  }

  public menuItems: MenuItem[] = [
    { label: 'Главная', href: 'index.html' },
    { label: 'Номера', href: 'room-grid.html' },
    { label: 'Рядом', href: 'location.html' },
    { label: 'События', href: 'event.html' },
    { label: 'Команда', href: 'team.html' },
    { label: 'Контакты', href: 'contact.html' }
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
