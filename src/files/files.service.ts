import { existsSync } from 'fs';
import { basename, join } from 'path';

import { Injectable, BadRequestException } from '@nestjs/common';


@Injectable()
export class FilesService {
  
    getStaticProductImage( imageName: string ) {

        // basename evita que un nombre como "../../package.json" salga de la carpeta.
        const path = join( __dirname, '../../static/products', basename( imageName ) );

        if ( !existsSync(path) ) 
            throw new BadRequestException(`No product found with image ${ imageName }`);

        return path;
    }


}
