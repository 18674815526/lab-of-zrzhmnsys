import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './entities/service.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly servicesRepository: Repository<Service>,
  ) {}

  async findAll(): Promise<Service[]> {
    return this.servicesRepository.find({ relations: ['provider'] });
  }

  async findOne(id: string): Promise<Service | null> {
    return this.servicesRepository.findOne({
      where: { id },
      relations: ['provider'],
    });
  }

  async findByProvider(providerId: string): Promise<Service[]> {
    return this.servicesRepository.find({ where: { providerId } });
  }

  async create(serviceData: Partial<Service>): Promise<Service> {
    const service = this.servicesRepository.create(serviceData);
    return this.servicesRepository.save(service);
  }

  async update(id: string, serviceData: Partial<Service>): Promise<Service | null> {
    await this.servicesRepository.update(id, serviceData);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.servicesRepository.delete(id);
  }
}
