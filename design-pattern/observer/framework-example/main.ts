import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { pathToFileURL } from 'node:url';

// Keyword for observer pattern in Nestjs
import { Subject } from 'rxjs';

export class Publisher {
  private updates = new Subject<string>();

  subscribe(observer: (update: string) => void) {
    return this.updates.subscribe(observer);
  }

  publish(update: string) {
    this.updates.next(update);
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const publisher = new Publisher();

  const subA = publisher.subscribe(update => {
    console.log('Observer A received:', update);
  });
  const subB = publisher.subscribe(update => {
    console.log('Observer B received:', update);
  });

  publisher.publish('First update');
  subA.unsubscribe();
  publisher.publish('Second update');
}
