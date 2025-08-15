import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { postJson } from '@/lib/api';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type FormValues = z.infer<typeof schema>;
type LoginResponse = { id: string; name: string; email: string };

export default function Login() {
  const navigate = useNavigate();

  // React Hook Form
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  // React Query mutation (destructured)
  const { mutate, isLoading, isError } = useMutation<LoginResponse, Error, FormValues>({
    mutationFn: (data: FormValues) => postJson<LoginResponse>('/api/auth/login', data),
    onSuccess: () => navigate('/add-products'),
  });

  return (
    <div className="min-h-screen grid place-items-center p-4">
      <div className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold">Let's the jounrney Begin</h1>

        <form onSubmit={handleSubmit((data) => mutate(data))} className="space-y-3">
          <Input placeholder="Email" type="email" {...register('email')} />
          {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}

          <Input placeholder="Password" type="password" {...register('password')} />
          {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}

          <Button className="w-full" type="submit" disabled={isLoading}>
            {isLoading ? 'Signing in…' : 'Login'}
          </Button>
        </form>

        {isError && <p className="text-xs text-red-500">Invalid credentials</p>}

        <div className="text-sm">
          No account? <Link className="underline" to="/register">Register</Link>
        </div>
      </div>
    </div>
  );
}
