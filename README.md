<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" /></a>
</p>


# Teslo API

1. Clonar proyecto
2. ```yarn install```
3. Clonar el archivo ```.env.template``` y renombrarlo a ```.env```
4. Cambiar las variables de entorno (```SEED_ADMIN_PASSWORD``` y ```SEED_DEMO_PASSWORD``` son las contraseñas de los usuarios que crea el seed; ```CORS_ORIGINS``` son los orígenes del frontend que pueden llamar a la API, separados por coma)
5. Levantar la base de datos
```
docker-compose up -d
```

6. Levantar: ```yarn start:dev```

7. Ejecutar SEED 
```
http://localhost:3000/api/seed
```

Con ```STAGE=dev``` el seed y el registro de usuarios quedan abiertos. Con cualquier otro valor el seed solo lo puede ejecutar un admin y el registro queda deshabilitado.


