import { Inject, Injectable, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { pathToFileURL } from 'node:url';

@Injectable()
export class AuthService {
  login(user: string): boolean {
    return user.trim().length > 0;
  }
}

@Injectable()
export class MailService {
  welcome(user: string): string {
    return `Welcome, ${user}!`;
  }
}

@Injectable()
export class Onboarding {
  @Inject(AuthService)
  private authService!: AuthService;

  @Inject(MailService)
  private mailService!: MailService;

  onboard(user: string): string {
    if (!this.authService.login(user)) {
      return 'Login failed';
    }
    return this.mailService.welcome(user);
  }
}

@Module({
  providers: [AuthService, MailService, Onboarding],
  exports: [Onboarding]
})
export class AppModule {}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const app = await NestFactory.createApplicationContext(AppModule);

  const onboarding = app.get(Onboarding);

  console.log(onboarding.onboard('user@example.mail'));

  await app.close();
}
