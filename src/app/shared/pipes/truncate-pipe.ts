import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
  pure: false
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, length= 20) {
    if (value.length > length) {
      return value.slice(0, length) + '...';
    }
    return value;
  }
}
