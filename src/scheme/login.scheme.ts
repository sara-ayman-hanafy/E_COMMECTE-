import * as z from 'zod';

export const loginScheme = z.object({
 
    email: z.string().nonempty('this field is required').email({ message: "Invalid email address." }),
    password: z.string().nonempty('this field is required').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, { message: "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character." }),
   
})

 export  type loginSchemeForm = z.infer<typeof loginScheme>;


