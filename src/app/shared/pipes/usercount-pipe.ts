import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'usercount'
})
export class UsercountPipe implements PipeTransform {
  transform(value: any[]): unknown {
    return value.length;
  }
}
