import { z } from 'zod';

export const tripFormSchema = z
    .object({
        title: z
            .string()
            .trim()
            .min(3, 'Назва має містити щонайменше 3 символи')
            .max(80, 'Максимум 80 символів'),
        startDate: z.string().min(1, 'Вкажіть дату початку'),
        endDate: z.string().min(1, 'Вкажіть дату завершення'),
        budget: z
            .number({ message: 'Введіть коректне число' })
            .positive('Бюджет має бути більшим за 0')
            .max(1_000_000, 'Занадто велика сума'),
        description: z
            .string()
            .trim()
            .max(300, 'Опис не може перевищувати 300 символів'),
    })
    .refine((data) => data.endDate >= data.startDate, {
        message: 'Дата завершення не може бути раніше дати початку',
        path: ['endDate'],
    });

export type TripFormValues = z.infer<typeof tripFormSchema>;

export const addStopFormSchema = z.object({
    tripId: z.string().min(1, 'Оберіть маршрут'),
    days: z
        .number({ message: 'Введіть кількість днів' })
        .int('Має бути ціле число')
        .min(1, 'Мінімум 1 день')
        .max(90, 'Максимум 90 днів'),
    notes: z
        .string()
        .trim()
        .max(250, 'Нотатка не може перевищувати 250 символів'),
});

export type AddStopFormValues = z.infer<typeof addStopFormSchema>;