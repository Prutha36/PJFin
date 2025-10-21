import {z} from  "zod";
 export const accountSchema =z.object({
    name:z.string().min(1,"Name is required"),
    type:z.enum(["CURRENT", "SAVINGS"]),
    balance: z
  .number({
    required_error: "Initial balance is required",
    invalid_type_error: "Balance must be a number",
  })
  .min(0, "Balance cannot be negative"),

    isDefault:z.boolean().default(false),
 });