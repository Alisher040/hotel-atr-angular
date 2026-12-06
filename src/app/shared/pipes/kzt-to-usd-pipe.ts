import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'kztToUsd',
})
export class KztToUsdPipe implements PipeTransform {
  transform(value: number, rate: number = 460): unknown {
    return (value / rate).toFixed(2);
  }
}
