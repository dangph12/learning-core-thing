import 'reflect-metadata';
import { pathToFileURL } from 'node:url';
import { Injectable, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

export interface Email {
  to: string;
  subject: string;
  body: string;
  cc?: string[];
}

@Injectable()
export class EmailBuilder {
  private to = '';
  private subject = '';
  private body = '';
  private cc: string[] = [];

  setTo(to: string): EmailBuilder {
    this.to = to;
    return this;
  }

  setSubject(subject: string): EmailBuilder {
    this.subject = subject;
    return this;
  }

  setBody(body: string): EmailBuilder {
    this.body = body;
    return this;
  }

  addCc(cc: string): EmailBuilder {
    this.cc.push(cc);
    return this;
  }

  build(): Email {
    const email: Email = {
      to: this.to,
      subject: this.subject,
      body: this.body,
      cc: [...this.cc]
    };

    this.to = '';
    this.subject = '';
    this.body = '';
    this.cc = [];

    return email;
  }
}

@Module({
  providers: [EmailBuilder],
  exports: [EmailBuilder]
})
export class AppModule {}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const app = await NestFactory.createApplicationContext(AppModule);
  const emailBuilder = app.get(EmailBuilder);

  const email = emailBuilder
    .setTo('abc.example.com')
    .setSubject('Hello')
    .setBody('This is a test email.')
    .build();
  console.log(email);

  await app.close();
}
