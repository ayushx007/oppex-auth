import { useState, FormEvent } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authService } from '@/lib/api';
import { loginSchema } from '@/lib/validation';
import { Mail, Lock, LogIn, Loader2 } from 'lucide-react';
import { ZodError } from 'zod';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>({});
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message;

  const validateField = (field: 'email' | 'password', value: string) => {
    try {
      if (field === 'email') {
        loginSchema.shape.email.parse(value);
        setErrors((prev) => ({ ...prev, email: undefined }));
      } else {
        loginSchema.shape.password.parse(value);
        setErrors((prev) => ({ ...prev, password: undefined }));
      }
    } catch (err) {
      if (err instanceof ZodError) {
        setErrors((prev) => ({ ...prev, [field]: err.errors[0].message }));
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError('');
    setErrors({});

    try {
      const validatedData = loginSchema.parse({ email, password });
      setLoading(true);

      const response = await authService.login({ email: validatedData.email, password: validatedData.password });
      
      if (response === 'Your email is validated. You can access the portal') {
        localStorage.setItem('userEmail', validatedData.email);
        localStorage.setItem('isAuthenticated', 'true');
        navigate('/dashboard');
      } else if (response === 'You need to validate your email to access the portal') {
        localStorage.setItem('userEmail', validatedData.email);
        navigate('/verify');
      } else {
        setApiError('Unexpected response from server.');
      }
    } catch (err) {
      if (err instanceof ZodError) {
        const fieldErrors: { email?: string; password?: string } = {};
        err.errors.forEach((error) => {
          const field = error.path[0] as 'email' | 'password';
          if (!fieldErrors[field]) {
            fieldErrors[field] = error.message;
          }
        });
        setErrors(fieldErrors);
      } else if (err && typeof err === 'object' && 'response' in err) {
        const axiosError = err as { response?: { data?: string; status?: number } };
        setApiError(axiosError.response?.data || 'Login failed. Please check your credentials.');
      } else {
        setApiError('Network error. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="auth-card">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back</h1>
          <p className="text-muted-foreground mt-2">Sign in to access your portal</p>
        </div>

        {successMessage && (
          <div className="bg-success/10 text-success rounded-lg p-3 mb-4 text-sm text-center">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (touched.email) validateField('email', e.target.value);
                }}
                onBlur={() => {
                  setTouched((prev) => ({ ...prev, email: true }));
                  validateField('email', email);
                }}
                className={`auth-input pl-11 ${errors.email && touched.email ? 'border-destructive focus:ring-destructive' : ''}`}
                placeholder="name@example.com"
              />
            </div>
            {errors.email && touched.email && <p className="error-message">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-foreground mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (touched.password) validateField('password', e.target.value);
                }}
                onBlur={() => {
                  setTouched((prev) => ({ ...prev, password: true }));
                  validateField('password', password);
                }}
                className={`auth-input pl-11 ${errors.password && touched.password ? 'border-destructive focus:ring-destructive' : ''}`}
                placeholder="Enter your password"
              />
            </div>
            {errors.password && touched.password && <p className="error-message">{errors.password}</p>}
          </div>

          {apiError && <p className="error-message">{apiError}</p>}

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                Signing in...
              </span>
            ) : (
              'Sign in'
            )}
          </button>
        </form>

        <p className="text-center text-muted-foreground mt-6">
          Don't have an account?{' '}
          <Link to="/signup" className="auth-link">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
