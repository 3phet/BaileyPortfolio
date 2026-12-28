import { Pipe, PipeTransform } from '@angular/core';

/** Turns seconds into 4:05 or 1:02:09. */
@Pipe({ name: 'clock' })
export class ClockPipe implements PipeTransform {
  transform(seconds: number): string {
    const s = Math.floor(seconds || 0);
    const two = (n: number) => String(n).padStart(2, '0');
    const hours = Math.floor(s / 3600);
    const minutes = Math.floor(s / 60) % 60;
    return hours ? `${hours}:${two(minutes)}:${two(s % 60)}` : `${minutes}:${two(s % 60)}`;
  }
}
