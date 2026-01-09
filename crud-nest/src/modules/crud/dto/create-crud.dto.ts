import {IsString, IsInt, Min} from 'class-validator'

export class CreateCrudDTO{
    
    
    @IsString()
    name: string;

    @IsInt()
    @Min(18)
    age: number
}