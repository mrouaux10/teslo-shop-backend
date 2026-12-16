import { Controller, Get, Post, Body, Patch, Param, Delete, ParseUUIDPipe, Query, Res } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';

import { Response } from 'express';

import { Product } from './entities/product.entity';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { FilterProductsDto } from './dto/filter-products.dto';

import { Auth, GetUser } from '../auth/decorators';
import { User } from '../auth/entities/user.entity';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @Auth()
  @ApiResponse({ status: 201, description: 'Product was created', type: Product  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 403, description: 'Forbidden. Token related.' })
  create(
    @Body() createProductDto: CreateProductDto,
    @GetUser() user: User,
  ) {
    return this.productsService.create(createProductDto, user );
  }

  @Get()
  @ApiResponse({
    status: 200,
    description: 'One page of products',
    headers: {
      'X-Total-Count': {
        description: 'How many products match the filter, across all pages',
        schema: { type: 'integer' },
      },
    },
  })
  async findAll(
    @Query() filterProductsDto: FilterProductsDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { products, total } = await this.productsService.findAll( filterProductsDto );

    // El cuerpo sigue siendo el array de siempre: el total va en un header
    // para no romper a quien ya consume la API.
    res.setHeader( 'X-Total-Count', total );

    return products;
  }

  @Get(':term')
  findOne(@Param( 'term' ) term: string) {
    return this.productsService.findOnePlain( term );
  }

  // Editar y borrar piden sesión; el servicio verifica que sea el dueño o un admin
  @Patch(':id')
  @Auth()
  update(
    @Param('id', ParseUUIDPipe ) id: string, 
    @Body() updateProductDto: UpdateProductDto,
    @GetUser() user: User,
  ) {
    return this.productsService.update( id, updateProductDto, user );
  }

  @Delete(':id')
  @Auth()
  remove(
    @Param('id', ParseUUIDPipe ) id: string,
    @GetUser() user: User,
  ) {
    return this.productsService.remove( id, user );
  }
}
