import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ReservasModule } from './reservas/reservas.module';
import { EmprestimosModule } from './emprestimos/emprestimos.module';

@Module({
  imports: [ReservasModule, EmprestimosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
