import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  async create(dto: CreateTaskDto): Promise<Task> {
    const task = this.taskRepository.create(dto);
    return await this.taskRepository.save(task);
  }

  async findAll(): Promise<Task[]> {
    return await this.taskRepository.find();
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.taskRepository.findOneBy({ id });
    if (!task) throw new NotFoundException(`Task with ID ${id} not found`);
    return task;
  }

  async remove(id: number): Promise<Task> {
    const task = await this.findOne(id);
    return await this.taskRepository.remove(task);
  }

  async update(id: number, dto: Partial<CreateTaskDto>): Promise<Task> {
    const task = await this.findOne(id);
    Object.assign(task, dto);
    return await this.taskRepository.save(task);
  }

  async toggleCompleted(id: number): Promise<Task> {
    const task = await this.findOne(id);
    task.completed = !task.completed;
    return await this.taskRepository.save(task);
  }
}