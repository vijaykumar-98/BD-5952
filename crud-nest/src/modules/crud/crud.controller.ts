import { Controller, Get, Post, Put, Delete, Body, Param, ValidationPipe,UseGuards,UseInterceptors } from '@nestjs/common';
import { CrudService } from './crud.service';
import { CreateCrudDTO } from './dto/create-crud.dto';
import type { CreateUserDTO } from './crud.service';
// import { AuthGuard } from 'src/auth/decorators/auth.decorator';
import  {Auth} from '../../auth/decorators/auth.decorator'
import { LoggingInterceptor } from 'src/auth/interceptors/logging.interceptor';

  
// @UseGuards(AuthGuard)
@UseInterceptors(LoggingInterceptor)
@Auth()
@Controller('/crud')
export class CrudController {
  constructor(private readonly crudService: CrudService) {}

  @Get()
  getAllUsers() {
    try{
    return this.crudService.getAll();
    }catch(error){
        console.error(error)
    }
  }

  @Post('/create')
  createUser(@Body() createUserDto: CreateUserDTO) {
    try{
    return this.crudService.createUser(createUserDto);
    }catch(error){
        console.error(error)
    }
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    try{
    return this.crudService.getUserById(parseInt(id, 10));
    }
    catch(error){
        console.error(error)
    }
  }

  @Put('/update/:id')
  updateUser(@Param('id') id: string, @Body() updateUserDTO: CreateUserDTO) {
    try{
    return this.crudService.updateuser(parseInt(id,10) , updateUserDTO);
    }catch(error){
        console.error(error)
    }
  }

  @Delete('/delete/:id')
  deleteUser(@Param('id') id: string) {
    try{
    return this.crudService.deleteUser(parseInt(id, 10));
    }catch(error){
        console.error(error)
    }
  }
}
