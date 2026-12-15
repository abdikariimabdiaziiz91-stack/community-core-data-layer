import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { CommunitiesModule } from './communities/communities.module';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/core_data_layer'),
    UsersModule,
    CommunitiesModule,
  ],
})
export class AppModule {}
