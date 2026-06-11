import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Shield, Globe, Eye, EyeOff, ArrowRight, User, Lock } from 'lucide-react';
import { Button } from '../components/ui';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return ( 

    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left: Marketing Panel */}
      <div className="relative bg-gradient-to-br from-blue-50 via-slate-50 to-blue-100 p-12 flex flex-col justify-between overflow-hidden hidden md:flex">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-200/30 rounded-full blur-3xl -ml-32 -mb-32" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-16">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-blue-700">DealFlow CRM</span>
          </div>
          
          <h1 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Master Every Deal.
            <br />
            Close with 
            
            <br />
            <span className="text-blue-600">Confidence.</span>
            <br />
            Accelerate Your
            <br />
            <span className="text-blue-600">Returns.</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-12">
            The intelligent pipeline management platform for modern
            investment teams to close more deals, faster.
          </p>

          <div className="grid grid-cols-2 gap-6 mb-16">
            <div>
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm mb-3">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1">Enterprise Secure</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                SOC2 Type II compliant with AES-256 at-rest encryption.
              </p>
            </div>
            <div>
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm mb-3">
                <Globe className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1">Global Intelligence</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Seamlessly track cross-border deal flow and regulations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-400 to-red-500 border-2 border-white flex items-center justify-center text-xs text-white font-medium">A</div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 border-2 border-white flex items-center justify-center text-xs text-white font-medium">B</div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-500 border-2 border-white flex items-center justify-center text-xs text-white font-medium">C</div>
            </div>
            <div className="text-xs text-slate-600">
              <span className="text-blue-600 font-semibold">500+ teams</span> on board
            </div>
          </div>

          <p className="text-sm italic text-slate-600 mt-4 border-l-4 border-blue-400 pl-4">
            "DealFlow has transformed how our team manages high-velocity rounds.
            The intelligence layer is a game changer."
          </p>
        </div>
      </div>

      {/* Right: Form Panel */}
      <div className="flex items-center justify-center p-8 md:p-12 bg-white">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-slate-900 mb-3">Welcome back</h1>
            <p className="text-slate-600">Sign in to manage your investment pipeline.</p>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </button>
            <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#F25022" d="M3 4.75C3 3.784 3.784 3 4.75 3h14.5C20.216 3 21 3.784 21 4.75v9.5c0 .966-.784 1.75-1.75 1.75h-6.5c-.552 0-1 .448-1 1V21l-4-3H4.75C3.784 18 3 17.216 3 16.25V4.75z"/>
              </svg>
              Microsoft
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Or continue with email</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Work Email</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 placeholder-slate-400"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-slate-700">Password</label>
                <Link to="#" className="text-sm font-medium text-blue-600 hover:text-blue-700">Forgot password?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-12 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 placeholder-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              Remember me for 30 days
            </label>

            <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white py-3 font-semibold flex items-center justify-center gap-2">
              Sign in to DealFlow CRM
              <ArrowRight className="w-4 h-4" />
            </Button>

            <Button type="button" variant="outline" className="w-full py-3 font-medium text-slate-700">
              Log in with single sign-on (SSO)
            </Button>
          </form>

          <div className="text-center mt-8">
            <p className="text-sm text-slate-600">
              New to DealFlow?{' '}
              <Link to="/signup" className="text-blue-600 hover:text-blue-700 font-semibold">
                Create account
              </Link>
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-slate-500 mt-8">
            <Shield className="w-3.5 h-3.5" />
            SOC 2 Type II • AES-256 AT-REST
          </div>
        </div>
      </div>
    </div>
  );
}
