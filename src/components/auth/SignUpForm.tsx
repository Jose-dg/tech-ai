'use client';

import { useState, useEffect, Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Check, CreditCard, TrendingUp, User } from "lucide-react";
import Link from 'next/link';

type SignupOrigin = 'default' | 'credit' | 'investment';

interface StepperProps {
  currentStep: number;
  totalSteps: number;
  origin: SignupOrigin;
}

interface FormData {
  // Step 1
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  // Step 2
  userType: 'credit' | 'invest' | '';
  // Step 3 - Credit
  amount: number[];
  termMonths: number[];
  purpose: string;
  // Step 3 - Investment
  amountToInvest: string;
  objective: string;
  investorType: string;
}

const REQUEST_CONSTANTS = {
  SOURCE_WEB: 'db009c15-a6c0-47d6-89fb-6a3788a60f43',
  TYPE_CREDIT: 'f333e2df-f7bd-4821-94ab-cccba5e3129a',
  TYPE_INVESTMENT: 'bafea952-c355-4aa9-a755-fef96beacaa4',
  STATUS_PENDING: '299362cf-c600-4b19-9863-8abc666f9593'
};

const Stepper: React.FC<StepperProps> = ({ currentStep, totalSteps, origin }) => {
  const getStepTitle = (step: number) => {
    if (origin !== 'default' && totalSteps === 2) {
      return step === 1 ? 'Información Personal' :
        origin === 'credit' ? 'Simular Crédito' : 'Perfil Inversor';
    }

    switch (step) {
      case 1: return 'Información Personal';
      case 2: return 'Tipo de Usuario';
      case 3: return 'Detalles Específicos';
      default: return '';
    }
  };

  const getStepIcon = (step: number) => {
    if (origin !== 'default' && totalSteps === 2) {
      return step === 1 ? User : (origin === 'credit' ? CreditCard : TrendingUp);
    }

    switch (step) {
      case 1: return User;
      case 2: return step <= currentStep ? Check : User;
      case 3: return currentStep === 3 ? (origin === 'credit' ? CreditCard : TrendingUp) : Check;
      default: return User;
    }
  };

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => {
          const Icon = getStepIcon(step);
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;

          return (
            <div key={step} className="flex items-center">
              <div className={cn(
                "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300",
                isActive && "border-primary bg-primary text-primary-foreground",
                isCompleted && "border-primary bg-primary text-primary-foreground",
                !isActive && !isCompleted && "border-muted-foreground text-muted-foreground"
              )}>
                <Icon className="w-5 h-5" />
              </div>
              {step < totalSteps && (
                <div className={cn(
                  "flex-1 h-0.5 mx-4 transition-all duration-300",
                  step < currentStep ? "bg-primary" : "bg-muted"
                )} />
              )}
            </div>
          );
        })}
      </div>
      <div className="text-center">
        <h2 className="text-xl font-semibold">{getStepTitle(currentStep)}</h2>
        <Progress value={(currentStep / totalSteps) * 100} className="mt-2" />
      </div>
    </div>
  );
};

function SignUpFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const origin = (searchParams.get('origin') as SignupOrigin) || 'default';

  const [currentStep, setCurrentStep] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const totalSteps = origin === 'default' ? 3 : 2;

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: origin === 'credit' ? 'credit' : origin === 'investment' ? 'invest' : '',
    amount: [100],
    termMonths: [1],
    purpose: '',
    amountToInvest: '',
    objective: '',
    investorType: ''
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const validateStep = (step: number): boolean => {
    setError('');

    switch (step) {
      case 1:
        if (!formData.name.trim()) {
          setError('El nombre es requerido');
          return false;
        }
        if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          setError('Por favor ingresa un email válido');
          return false;
        }
        if (formData.password.length < 8) {
          setError('La contraseña debe tener al menos 8 caracteres');
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          setError('Las contraseñas no coinciden');
          return false;
        }
        return true;

      case 2:
        if (!formData.userType) {
          setError('Por favor selecciona el tipo de usuario');
          return false;
        }
        return true;

      case 3:
        if (formData.userType === 'credit') {
          if (!formData.purpose) {
            setError('Por favor selecciona el propósito del crédito');
            return false;
          }
        } else if (formData.userType === 'invest') {
          if (!formData.amountToInvest || !formData.objective || !formData.investorType) {
            setError('Por favor completa todos los campos');
            return false;
          }
        }
        return true;

      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setError('');
    }
  };

  const createUserAccount = async () => {
    const response = await fetch('fintech/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: formData.email,
        email: formData.email,
        password: formData.password,
        first_name: formData.name.split(' ')[0],
        last_name: formData.name.split(' ').slice(1).join(' ') || '',
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error al crear la cuenta');
    }

    return response.json();
  };

  const createUserProfile = async (userId: string) => {
    let profileData: any = {
      user: userId,
    };

    // Solo agregar datos del perfil si es de inversión
    if (formData.userType === 'invest') {
      profileData = {
        ...profileData,
        risk_tolerance: formData.investorType === 'Conservador' ? 'LOW' :
          formData.investorType === 'Moderado' ? 'MODERATE' : 'HIGH',
        investment_experience: formData.objective,
      };
    }

    const response = await fetch('fintech/api/user/profile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profileData),
    });

    if (!response.ok) {
      throw new Error('Error al crear el perfil de usuario');
    }

    return response.json();
  };


  const createUserRequest = async (userId: string) => {
    let requestData: any = {
      user: userId,
      source: REQUEST_CONSTANTS.SOURCE_WEB,
    };

    if (formData.userType === 'credit') {
      requestData = {
        ...requestData,
        type: REQUEST_CONSTANTS.TYPE_CREDIT,
      };
    } else if (formData.userType === 'invest') {
      requestData = {
        ...requestData,
        type: REQUEST_CONSTANTS.TYPE_INVESTMENT,
      };
    }

    const response = await fetch('fintech/api/user/requests', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData),
    });

    if (!response.ok) {
      throw new Error('Error al crear la solicitud');
    }

    return response.json();
  };

  const createRequestDetail = async (requestId: string) => {
    let detailData: any = {
      request: requestId,
    };

    if (formData.userType === 'credit') {
      detailData = {
        ...detailData,
        amount: formData.amount[0],
        term_days: formData.termMonths[0] * 30, // Convertir meses a días
        purpose: formData.purpose.toUpperCase().replace(/\s+/g, '_'),
      };

      const response = await fetch('fintech/api/user/requests/credit-detail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(detailData),
      });

      if (!response.ok) {
        throw new Error('Error al crear el detalle del crédito');
      }

      return response.json();
    } else if (formData.userType === 'invest') {
      detailData = {
        ...detailData,
        investement_amount: parseFloat(formData.amountToInvest),
        investment_horizon: 365, // Default a 1 año, puedes ajustar según necesites
        risk_tolerance: formData.investorType,
        investment_goal: formData.objective,
      };

      const response = await fetch('fintech/api/user/requests/investment-detail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(detailData),
      });

      if (!response.ok) {
        throw new Error('Error al crear el detalle de la inversión');
      }

      return response.json();
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setLoading(true);
    setError('');

    try {
      // 1. Crear el usuario
      const userData = await createUserAccount();

      // 2. Crear el perfil de usuario
      await createUserProfile(userData.user.id);

      // 3. Si el usuario tiene preferencias específicas, crear la solicitud
      if (formData.userType === 'credit' || formData.userType === 'invest') {
        const requestData = await createUserRequest(userData.user.id);

        // 4. Crear el detalle de la solicitud
        await createRequestDetail(requestData.request_id);
      }

      // 5. Iniciar sesión automáticamente
      const result = await signIn('credentials', {
        username: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setError('Cuenta creada exitosamente, pero hubo un problema al iniciar sesión. Por favor, inicia sesión manualmente.');
        setTimeout(() => {
          router.push('/sign-in');
        }, 3000);
      } else {
        // Redirigir según el tipo de usuario
        if (formData.userType === 'credit') {
          router.push('/dashboard/credits');
        } else if (formData.userType === 'invest') {
          router.push('/dashboard/investments');
        } else {
          router.push('/dashboard');
        }
      }
    } catch (error: any) {
      console.error('Error en el registro:', error);
      setError(error.message || 'Error al crear la cuenta. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };


  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  const [direction, setDirection] = useState(0);

  const goToStep = (step: number) => {
    setDirection(step > currentStep ? 1 : -1);
    setCurrentStep(step);
  };

  const renderStep = () => {
    const stepContent = (() => {
      if (origin !== 'default' && currentStep === 2) {
        return origin === 'credit' ? renderCreditStep() : renderInvestmentStep();
      }

      switch (currentStep) {
        case 1:
          return renderPersonalInfoStep();
        case 2:
          return renderUserTypeStep();
        case 3:
          return formData.userType === 'credit' ? renderCreditStep() : renderInvestmentStep();
        default:
          return null;
      }
    })();

    return (
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentStep}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 }
          }}
          className="w-full"
        >
          {stepContent}
        </motion.div>
      </AnimatePresence>
    );
  };

  const renderPersonalInfoStep = () => (
    <div className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Nombre completo</Label>
        <Input
          id="name"
          type="text"
          placeholder="Tu nombre completo"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="tu@email.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Contraseña</Label>
        <Input
          id="password"
          type="password"
          placeholder="Mínimo 8 caracteres"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="Confirma tu contraseña"
          value={formData.confirmPassword}
          onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
          required
        />
      </div>
    </div>
  );

  const renderUserTypeStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <p className="text-muted-foreground">¿Qué te interesa más?</p>
      </div>
      <div className="grid gap-4">
        <Card
          className={cn(
            "cursor-pointer transition-all duration-200 hover:shadow-md",
            formData.userType === 'credit' && "ring-2 ring-primary"
          )}
          onClick={() => setFormData({ ...formData, userType: 'credit' })}
        >
          <CardContent className="flex items-center p-6">
            <CreditCard className="w-8 h-8 text-primary mr-4" />
            <div>
              <h3 className="font-semibold">Solicitar un crédito</h3>
              <p className="text-sm text-muted-foreground">Simula y solicita el crédito que necesitas</p>
            </div>
          </CardContent>
        </Card>
        <Card
          className={cn(
            "cursor-pointer transition-all duration-200 hover:shadow-md",
            formData.userType === 'invest' && "ring-2 ring-primary"
          )}
          onClick={() => setFormData({ ...formData, userType: 'invest' })}
        >
          <CardContent className="flex items-center p-6">
            <TrendingUp className="w-8 h-8 text-primary mr-4" />
            <div>
              <h3 className="font-semibold">Invertir mi dinero</h3>
              <p className="text-sm text-muted-foreground">Haz crecer tu dinero con nuestras opciones de inversión</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderCreditStep = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label className="text-base font-medium">Monto del crédito</Label>
          <div className="mt-2">
            <Slider
              value={formData.amount}
              // Revisa que puse que value puede se any
              onValueChange={(value : any) => setFormData({ ...formData, amount: value })}
              max={300}
              min={50}
              step={50}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
              <span>$50</span>
              <span className="font-medium text-foreground">{formatCurrency(formData.amount[0])}</span>
              <span>$300</span>
            </div>
          </div>
        </div>

        <div>
          <Label className="text-base font-medium">Plazo en meses</Label>
          <div className="mt-2">
            <Slider
              value={formData.termMonths}
              // Revisa que puse que value puede se any
              onValueChange={(value: any) => setFormData({ ...formData, termMonths: value })}
              max={12}
              min={1}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
              <span>1 mes</span>
              <span className="font-medium text-foreground">{formData.termMonths[0]} meses</span>
              <span>12 meses</span>
            </div>
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="purpose">Propósito del crédito</Label>
          <Select value={formData.purpose} onValueChange={(value) => setFormData({ ...formData, purpose: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Selecciona el propósito" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Vivienda">Emergencia</SelectItem>
              <SelectItem value="Vivienda">Vivienda</SelectItem>
              <SelectItem value="Vehículo">Vehículo</SelectItem>
              <SelectItem value="Viaje">Viaje</SelectItem>
              <SelectItem value="Inversión">Inversión</SelectItem>
              <SelectItem value="Otro">Otro</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-muted p-4 rounded-lg">
        <h4 className="font-medium mb-2">Resumen de tu simulación</h4>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Monto:</span>
            <span className="font-medium">{formatCurrency(formData.amount[0])}</span>
          </div>
          <div className="flex justify-between">
            <span>Plazo:</span>
            <span className="font-medium">{formData.termMonths[0]} meses</span>
          </div>
          <div className="flex justify-between">
            <span>Cuota estimada mensual:</span>
            <span className="font-medium text-primary">
              {formatCurrency(formData.amount[0] / (formData.termMonths[0]))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInvestmentStep = () => (
    <div className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="amountToInvest">Monto a invertir</Label>
        <Input
          id="amountToInvest"
          type="number"
          placeholder="Ej: 5,000,000"
          value={formData.amountToInvest}
          onChange={(e) => setFormData({ ...formData, amountToInvest: e.target.value })}
          required
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="objective">Objetivo de inversión</Label>
        <Select value={formData.objective} onValueChange={(value) => setFormData({ ...formData, objective: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Selecciona tu objetivo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Ahorro">Ahorro</SelectItem>
            <SelectItem value="Crecimiento patrimonial">Crecimiento patrimonial</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="investorType">Perfil de inversor</Label>
        <Select value={formData.investorType} onValueChange={(value) => setFormData({ ...formData, investorType: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Selecciona tu perfil" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Conservador">Conservador</SelectItem>
            <SelectItem value="Moderado">Moderado</SelectItem>
            <SelectItem value="Agresivo">Agresivo</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="bg-muted p-4 rounded-lg">
        <h4 className="font-medium mb-2">Tu perfil de inversión</h4>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Objetivo:</span>
            <span className="font-medium">{formData.objective || 'No seleccionado'}</span>
          </div>
          <div className="flex justify-between">
            <span>Perfil:</span>
            <span className="font-medium">{formData.investorType || 'No seleccionado'}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const isLastStep = currentStep === totalSteps;

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card className="overflow-hidden">
        {/* <CardContent className="grid p-0 md:grid-cols-2"> */}
        <CardContent className="grid p-0">
          <div className="p-6 md:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">Crear cuenta</h1>
                <p className="text-balance text-muted-foreground">
                  Únete a nuestra plataforma financiera
                </p>
              </div>

              <Stepper currentStep={currentStep} totalSteps={totalSteps} origin={origin} />

              {renderStep()}

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-destructive/10 border border-destructive/20 rounded-md"
                >
                  <p className="text-sm text-destructive">{error}</p>
                </motion.div>
              )}

              <div className="flex gap-3">
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    className="flex-1"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Anterior
                  </Button>
                )}

                {isLastStep ? (
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex-1"
                  >
                    {loading ? 'Creando cuenta...' : 'Crear cuenta'}
                  </Button>
                ) : (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="flex-1"
                  >
                    Siguiente
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>

              <div className="text-center text-sm">
                ¿Ya tienes cuenta?{" "}
                <Link href="/sign-in" className="underline underline-offset-4">
                  Inicia sesión
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary">
        Al crear tu cuenta, aceptas nuestros <a href="#">Términos de Servicio</a>{" "}
        y <a href="#">Política de Privacidad</a>.
      </div>
    </div>
  );
}

export default function SignUpForm() {
  return (
    <Suspense fallback={
      <div className="flex flex-col gap-6">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded mb-4"></div>
          <div className="h-4 bg-muted rounded mb-2"></div>
          <div className="h-4 bg-muted rounded"></div>
        </div>
      </div>
    }>
      <SignUpFormContent />
    </Suspense>
  );
}