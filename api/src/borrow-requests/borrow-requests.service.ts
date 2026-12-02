import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const DEFAULT_DAILY_FINE_RATE = 1.0;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const targetBookIds = dto.bookIds?.length
      ? dto.bookIds
      : dto.bookId
        ? [dto.bookId]
        : [];

    if (targetBookIds.length === 0) {
      throw new BadRequestException('Provide bookId or bookIds');
    }

    const books = await this.prisma.book.findMany({
      where: { id: { in: targetBookIds } },
    });

    if (books.length !== new Set(targetBookIds).size) {
      throw new NotFoundException('One or more requested books were not found');
    }

    const defaultDueDate =
      dto.dueDate ? new Date(dto.dueDate) : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

    const created = await Promise.all(
      targetBookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: {
            userId,
            bookId,
            status: BorrowStatus.PENDING,
            dueDate: defaultDueDate,
            fineAmount: 0,
          },
          include: {
            book: true,
            user: { select: { id: true, email: true, role: true } },
          },
        }),
      ),
    );

    return created.length === 1 ? created[0] : created;
  }

  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        book: true,
        user: { select: { id: true, email: true, role: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateStatus(id: number, dto: UpdateBorrowRequestDto) {
    const existing = await this.prisma.borrowRequest.findUnique({
      where: { id },
      include: { book: true },
    });

    if (!existing) {
      throw new NotFoundException(`Borrow request #${id} not found`);
    }

    const nextStatus = dto.status ?? existing.status;
    const nextDueDate = dto.dueDate
      ? new Date(dto.dueDate)
      : existing.dueDate ?? new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);

    let returnedAt = dto.returnedAt ? new Date(dto.returnedAt) : existing.returnedAt;
    let fineAmount = existing.fineAmount;

    if (nextStatus === BorrowStatus.RETURNED) {
      returnedAt = returnedAt ?? new Date();
      fineAmount = calculateFine(
        nextDueDate,
        returnedAt,
        dto.ratePerDay ?? DEFAULT_DAILY_FINE_RATE,
      );
    }

    if (
      nextStatus === BorrowStatus.APPROVED &&
      existing.status !== BorrowStatus.APPROVED &&
      existing.book.availableCopies > 0
    ) {
      await this.prisma.book.update({
        where: { id: existing.bookId },
        data: { availableCopies: { decrement: 1 } },
      });
    } else if (
      nextStatus === BorrowStatus.RETURNED &&
      existing.status === BorrowStatus.APPROVED
    ) {
      await this.prisma.book.update({
        where: { id: existing.bookId },
        data: { availableCopies: { increment: 1 } },
      });
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: nextStatus,
        dueDate: nextDueDate,
        returnedAt,
        fineAmount,
      },
      include: {
        book: true,
        user: { select: { id: true, email: true, role: true } },
      },
    });
  }
}