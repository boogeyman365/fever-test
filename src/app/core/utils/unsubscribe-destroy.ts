import { Component, Injectable, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable()

export abstract class UnsubscribeDestroy implements OnDestroy {
  protected destroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}