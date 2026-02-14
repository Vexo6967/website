import React, { useState } from 'react';
    import { useForm } from 'react-hook-form';
    import { zodResolver } from '@hookform/resolvers/zod';
    import { z } from 'zod';
    import { toast } from 'react-toastify';
    import { LogIn, Key } from 'lucide-react';
    import Header from '../components/Header';
    import Footer from '../components/Footer';

    const loginSchema = z.object({
      email: z.string().email('Invalid email address'),
      password: z.string().min(6, 'Password must be at least 6 characters'),
    });

    const keySchema = z.object({
      key: z.string().min(10, 'Invalid key format'),
      discordId: z.string().min(1, 'Discord ID is required'),
    });

    type LoginForm = z.infer<typeof loginSchema>;
    type KeyForm = z.infer<typeof keySchema>;

    export default function Login() {
      const [isKeyLogin, setIsKeyLogin] = useState(false);

      const loginForm = useForm<LoginForm>({
        resolver: zodResolver(loginSchema),
      });

      const keyForm = useForm<KeyForm>({
        resolver: zodResolver(keySchema),
      });

      const handleLogin = (data: LoginForm) => {
        // Check for admin account
        if (data.email === 'borisburaj@gmail.com' && data.password === 'BurajBoris132') {
          toast.success('Welcome, Administrator!');
          // Redirect to admin dashboard
        } else {
          toast.error('Invalid credentials');
        }
      };

      const handleKeyLogin = (data: KeyForm) => {
        toast.info('Key validation coming soon!');
      };

      const handleDiscordLogin = () => {
        toast.info('Discord OAuth coming soon!');
      };

      return (
        <div className="min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-black">
          <Header />
          
          <main className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md mx-auto">
              <div className="bg-red-900/50 backdrop-blur-sm border border-red-800 rounded-lg p-8">
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center w-16 h-16 bg-red-700 rounded-full mx-auto mb-4">
                    {isKeyLogin ? (
                      <Key className="h-8 w-8 text-red-100" />
                    ) : (
                      <LogIn className="h-8 w-8 text-red-100" />
                    )}
                  </div>
                  <h1 className="text-2xl font-bold text-white mb-2">
                    {isKeyLogin ? 'Login with Key' : 'Login'}
                  </h1>
                  <p className="text-red-200">
                    {isKeyLogin ? 'Enter your key and Discord ID' : 'Access your dashboard'}
                  </p>
                </div>

                {!isKeyLogin ? (
                  <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-red-200 mb-2">
                        Email
                      </label>
                      <input
                        {...loginForm.register('email')}
                        type="email"
                        className="w-full px-3 py-2 bg-red-950 border border-red-800 rounded-lg text-white placeholder-red-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="Enter your email"
                      />
                      {loginForm.formState.errors.email && (
                        <p className="text-red-400 text-sm mt-1">
                          {loginForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-red-200 mb-2">
                        Password
                      </label>
                      <input
                        {...loginForm.register('password')}
                        type="password"
                        className="w-full px-3 py-2 bg-red-950 border border-red-800 rounded-lg text-white placeholder-red-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="Enter your password"
                      />
                      {loginForm.formState.errors.password && (
                        <p className="text-red-400 text-sm mt-1">
                          {loginForm.formState.errors.password.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      Login
                    </button>
                  </form>
                ) : (
                  <form onSubmit={keyForm.handleSubmit(handleKeyLogin)} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-red-200 mb-2">
                        License Key
                      </label>
                      <input
                        {...keyForm.register('key')}
                        type="text"
                        className="w-full px-3 py-2 bg-red-950 border border-red-800 rounded-lg text-white placeholder-red-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="Enter your key"
                      />
                      {keyForm.formState.errors.key && (
                        <p className="text-red-400 text-sm mt-1">
                          {keyForm.formState.errors.key.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-red-200 mb-2">
                        Discord ID
                      </label>
                      <input
                        {...keyForm.register('discordId')}
                        type="text"
                        className="w-full px-3 py-2 bg-red-950 border border-red-800 rounded-lg text-white placeholder-red-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="Enter your Discord ID"
                      />
                      {keyForm.formState.errors.discordId && (
                        <p className="text-red-400 text-sm mt-1">
                          {keyForm.formState.errors.discordId.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      Verify Key
                    </button>
                  </form>
                )}

                <div className="mt-6 space-y-4">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-red-800"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-red-900/50 text-red-200">Or</span>
                    </div>
                  </div>

                  <button
                    onClick={handleDiscordLogin}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    Login with Discord
                  </button>

                  <button
                    onClick={() => setIsKeyLogin(!isKeyLogin)}
                    className="w-full text-red-400 hover:text-red-300 text-sm transition-colors"
                  >
                    {isKeyLogin ? 'Login with email instead' : 'Login with key instead'}
                  </button>
                </div>
              </div>
            </div>
          </main>

          <Footer />
        </div>
      );
    }