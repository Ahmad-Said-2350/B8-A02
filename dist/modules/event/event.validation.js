import { z } from "zod";
export const createEventSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    category: z.string().min(1, "Category is required"),
    date: z.string().refine((value) => !isNaN(Date.parse(value)), {
        message: "Invalid date",
    }),
    location: z.string().min(1, "Location is required"),
    total_seats: z.number().int("Must be a whole number").min(1, "Must be at least 1"),
    price: z.number().min(0, "Price must be 0 or greater"),
});
export const eventIdSchema = z.object({
    id: z.coerce.number().int("Invalid id").min(1, "Invalid id"),
});
export const updateEventSchema = z
    .object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    category: z.string().min(1, "Category is required"),
    date: z.string().refine((value) => !isNaN(Date.parse(value)), {
        message: "Invalid date",
    }),
    location: z.string().min(1, "Location is required"),
    total_seats: z.number().int("Must be a whole number").min(1, "Must be at least 1"),
    price: z.number().min(0, "Price must be 0 or greater"),
})
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
});
//# sourceMappingURL=event.validation.js.map