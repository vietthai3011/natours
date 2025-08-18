import * as z from "zod";

export const tourSchema = z.object({
    name: z.string(),
    price: z.coerce.number().gt(0),
});

export type Tour = z.infer<typeof tourSchema>;

