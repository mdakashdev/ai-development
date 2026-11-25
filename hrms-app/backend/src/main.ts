import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

const app = await NestFactory.create(AppModule);
app.setGlobalPrefix('api/v1'); // SRS §6.2
app.enableCors({ origin: 'http://localhost:3000' });
SwaggerModule.setup('api/docs', app, SwaggerModule.createDocument(app, new DocumentBuilder().setTitle('HRMS API').setVersion('1.0').addBearerAuth().build()));
await app.listen(process.env.PORT ?? 4000);
