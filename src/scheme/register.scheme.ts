import { Phone } from 'lucide-react';
import * as z from 'zod';

export const registerScheme = z.object({
    name: z.string().nonempty('this field is required').min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().nonempty('this field is required').email({ message: "Invalid email address." }),
    password: z.string().nonempty('this field is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, { message: "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character." }),
    rePassword: z.string().nonempty('this field is required'),
    phone: z.string().nonempty('this field is required').regex(/^(002)?(01)[0-25\d{8}$]/)
}).refine((data) => data.password === data.rePassword, {
    message: "Passwords don't match"
})

 export  type RegisterSchemeForm = z.infer<typeof registerScheme>;


