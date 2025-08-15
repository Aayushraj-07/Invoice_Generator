import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { postJson } from '@/lib/api';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const schema = z.object({ name: z.string().min(1), email: z.string().email(), password: z.string().min(6) });
type FormValues = z.infer<typeof schema>;

export default function Register() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(schema) });
  const mutation = useMutation({
    mutationFn: (v: FormValues) => postJson('/api/auth/register', v),
    onSuccess: () => navigate('/login')
  });

  return (
    <div className="min-h-screen grid place-items-center p-4">
      <div className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold">Register</h1>
        <form onSubmit={handleSubmit(v => mutation.mutate(v))} className="space-y-3">
          <Input placeholder="Full name" {...register('name')} />
          {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
          <Input placeholder="Email" type="email" {...register('email')} />
          {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
          <Input placeholder="Password" type="password" {...register('password')} />
          {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
          <Button className="w-full" type="submit" disabled={mutation.isLoading}>{mutation.isLoading ? 'Creating…' : 'Create account'}</Button>
        </form>
        <div className="text-sm">Already have an account? <Link className="underline" to="/login">Login</Link></div>
      </div>
    </div>
  );
}
