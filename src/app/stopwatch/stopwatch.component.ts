import {Component, OnDestroy} from '@angular/core';

@Component({
  selector: 'app-stopwatch',
  imports: [],
  templateUrl: './stopwatch.component.html',
  styleUrl: './stopwatch.component.scss'
})
export class StopwatchComponent implements OnDestroy {
  ngOnDestroy(): void {
    clearInterval(this.interval);
  }
  time=0;
  isRunning = false;
  interval:any = null;

  start() {
    if (!this.isRunning) {
      this.isRunning = true;
      this.interval = setInterval(() => {
        this.time++;
      }, 1000);
    }
  }
  stop() {
    this.isRunning = false;
    clearInterval(this.interval);
  }
  reset() {
    this.stop();
    this.time = 0;
  }
  get heure() {
    return Math.floor(this.time / 3600);
  }
  get minute() {
    return Math.floor((this.time % 3600) / 60);
  }
  get seconde() {
    return this.time % 60;
  }
  affichage(val: number): string {
    return (val<10) ? `0${val}` : val.toString();
  }

}
