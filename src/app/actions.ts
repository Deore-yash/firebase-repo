'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export async function submitContactForm(prevState: any, formData: FormData) {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Please correct the errors and try again.',
      success: false,
    };
  }
  
  const { name, email, message } = validatedFields.data;

  try {
    // Here you would typically send an email using a service like Resend, SendGrid, etc.
    console.log('Form data submitted:');
    console.log({ name, email, message });

    // Simulate an API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // On successful submission
    return {
      success: true,
      message: `Thank you, ${name}! Your message has been sent.`,
      errors: {},
    };
  } catch (error) {
    // On failure
    return {
      success: false,
      message: 'Something went wrong. Please try again later.',
      errors: {},
    };
  }
}
