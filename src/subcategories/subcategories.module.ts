import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubcategoriesService } from './subcategories.service';
import { SubcategoriesController } from './subcategories.controller';
import { Subcategory } from './subcategory.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Subcategory])], // <--- important !
  providers: [SubcategoriesService],
  controllers: [SubcategoriesController],
  exports: [TypeOrmModule], // si tu veux l’utiliser dans ProductModule
})
export class SubcategoriesModule {}