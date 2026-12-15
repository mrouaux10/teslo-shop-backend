import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  app.setGlobalPrefix('api');

  // Orígenes que pueden llamar a la API desde un navegador, separados por coma
  // (por ejemplo, el frontend en Netlify y el de desarrollo).
  // Sin la variable no se habilita ninguno: un deploy sin configurar queda cerrado, no abierto a todos.
  const corsOrigins = ( process.env.CORS_ORIGINS ?? '' )
    .split(',')
    .map( origin => origin.trim() )
    .filter( Boolean );

  app.enableCors({
    origin: corsOrigins,
    // El total del catálogo viaja en este header: sin exponerlo,
    // el navegador no deja leerlo desde otro origen.
    exposedHeaders: ['X-Total-Count'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    })
  );

  const config = new DocumentBuilder()
    .setTitle('Teslo RESTFul API')
    .setDescription('Teslo shop endpoints')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);


  await app.listen(process.env.PORT || 3000);
  logger.log(`App running on port ${ process.env.PORT || 3000 }`);
}
bootstrap();
