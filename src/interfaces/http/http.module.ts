import { Module } from '@nestjs/common';
import { FireController } from './controllers/fire.controller';
import { FireApplicationModule } from 'src/application/use-cases/fire-application.module';

@Module({
  imports: [FireApplicationModule],
  controllers: [FireController],
})
export class HttpModule {}
