import { Body, Controller, Param } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Get, Post, Patch, Delete } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(){
    return this.productsService.findAll();
  }

  @Post()
  create(@Body() dto: CreateProductDto){
    return this.productsService.create(dto)
  }

  @Get(':id')
  findOne(@Param('id') id: string){
    return this.productsService.findOne(id)
  }

  @Patch(':id')
  update(@Param('id') id:string, @Body() dto: UpdateProductDto){
    return this.productsService.update(id, dto)
  }

  @Delete(':id')
  remove(@Param('id') id:string){
    return this.productsService.remove(id)
  }
}
