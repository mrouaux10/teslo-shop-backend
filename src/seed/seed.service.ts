import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

import * as bcrypt from 'bcrypt';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';

import { ProductsService } from './../products/products.service';
import { initialData } from './data/seed-data';
import { User } from '../auth/entities/user.entity';
import { LoginUserDto } from '../auth/dto';


@Injectable()
export class SeedService {

  constructor(
    private readonly productsService: ProductsService,

    @InjectRepository( User )
    private readonly userRepository: Repository<User>,

    private readonly configService: ConfigService,
  ) {}


  async runSeed() {

    const seedUsers = this.getSeedUsers();

    await this.deleteTables();
    const adminUser = await this.insertUsers( seedUsers );

    await this.insertNewProducts( adminUser );

    return 'SEED EXECUTED';
  }

  // Las claves salen de variables de entorno para que no queden en el repositorio.
  // Se leen antes de borrar las tablas: si falta alguna, la base queda como estaba.
  private getSeedUsers() {

    return initialData.users.map( ({ passwordVariable, ...user }) => {
      const password = this.configService.get<string>( passwordVariable );

      if ( !password )
        throw new InternalServerErrorException(`Missing ${ passwordVariable } environment variable`);

      // Tiene que cumplir las reglas del login: si no, nadie podría entrar con esa cuenta.
      const errors = validateSync( plainToInstance( LoginUserDto, { email: user.email, password } ) );
      if ( errors.length > 0 )
        throw new InternalServerErrorException(`${ passwordVariable } must have 6 to 50 characters, an uppercase, a lowercase letter and a number`);

      return this.userRepository.create({
        ...user,
        password: bcrypt.hashSync( password, 10 ),
      });
    });

  }

  private async deleteTables() {

    await this.productsService.deleteAllProducts();

    const queryBuilder = this.userRepository.createQueryBuilder();
    await queryBuilder
      .delete()
      .where({})
      .execute()

  }

  private async insertUsers( users: User[] ) {

    const dbUsers = await this.userRepository.save( users );

    return dbUsers[0];
  }


  private async insertNewProducts( user: User ) {
    await this.productsService.deleteAllProducts();

    const products = initialData.products;

    const insertPromises = [];

    products.forEach( product => {
      insertPromises.push( this.productsService.create( product, user ) );
    });

    await Promise.all( insertPromises );


    return true;
  }


}
