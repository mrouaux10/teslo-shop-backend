import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsOptional } from 'class-validator';

import { PaginationDto } from '../../common/dtos/pagination.dto';


export class FilterProductsDto extends PaginationDto {

    @ApiProperty({
        required: false,
        enum: ['men','women','kid','unisex'],
        description: 'Only the products of this gender',
    })
    @IsOptional()
    @IsIn(['men','women','kid','unisex'])
    gender?: string;

}
