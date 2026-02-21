import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { Prisma } from 'src/generated/prisma/client';

@Injectable()
export class ProductsService {
    constructor(private readonly prisma: PrismaService){}

    findAll(){
        return this.prisma.product.findMany({
            orderBy: {createdAt: 'desc'}
        })
    }

    async findOne(id: string){
        const product = await this.prisma.product.findUnique({where : {id}})
        if(!product) throw new NotFoundException('Товар не найден')
        return product
    }

    create(data: Prisma.ProductCreateInput){
        return this.prisma.product.create({data})
    }

    async update(id: string , data: Prisma.ProductUpdateInput){
        await this.findOne(id)
        return this.prisma.product.update({where : {id}, data})
    }

    async remove(id: string){
        await this.findOne(id)
        return this.prisma.product.delete({where : {id}})
    }
}
