import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '@/lib/api';
import { MailCheck, Loader2, CheckCircle } from 'lucide-react';

const Verify = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const email = localStorage.getItem('userEmail');

  const handleValidate = async () => {
    if (!email) {
      setError('No email found. Please log in again.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await authService.validateEmail(email);
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/dashboard');
    } catch (err: unknown) {
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosError = err as { response?: { data?: string; status?: number } };
        setError(axiosError.response?.data || 'Validation failed. Please try again.');
      } else {
        setError('Network error. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="auth-card text-center">
        <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-6">
          <MailCheck className="w-8 h-8 text-amber-600" />
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2">Verify your email</h1>
        <p className="text-muted-foreground mb-2">
          You need to validate your email to access the portal.
        </p>
        {email && (
          <p className="text-sm text-muted-foreground mb-6">
            Email: <span className="font-medium text-foreground">{email}</span>
          </p>
        )}

        <div className="bg-muted rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <p className="text-sm text-left text-muted-foreground">
              Click the button below to validate your email and gain access to the dashboard.
            </p>
          </div>
        </div>

        {error && <p className="error-message mb-4">{error}</p>}

        <button
          onClick={handleValidate}
          className="auth-button"
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              Validating...
            </span>
          ) : (
            'Validate Now'
          )}
        </button>

        <button
          onClick={() => navigate('/login')}
          className="auth-button-secondary mt-3"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default Verify;
