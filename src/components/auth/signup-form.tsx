import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { useRegister } from '@/utils/api/mutations/authMutations'
import { signupSchema, type SignupValues } from './auth-schema'

const FIELD_CLASS = 'border-border bg-muted/50'

export const SignupForm = () => {
  const register = useRegister()
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: '', email: '', password: '' },
  })

  const onSubmit = (values: SignupValues) =>
    register.mutate(values, {
      onError: (error) => form.setError('root', { message: error.message }),
    })

  const rootError = form.formState.errors.root?.message

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4"
        noValidate
        data-testid="signup-form"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Name</FormLabel>
              <FormControl>
                <Input
                  autoComplete="name"
                  placeholder="Your name"
                  className={FIELD_CLASS}
                  data-testid="signup-form-name-input"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className={FIELD_CLASS}
                  data-testid="signup-form-email-input"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  autoComplete="new-password"
                  className={FIELD_CLASS}
                  data-testid="signup-form-password-input"
                  {...field}
                />
              </FormControl>
              <FormDescription className="text-xs">At least 8 characters.</FormDescription>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        {rootError && (
          <p role="alert" className="text-sm text-destructive" data-testid="signup-form-error">
            {rootError}
          </p>
        )}

        <Button
          type="submit"
          className="w-full"
          disabled={register.isPending}
          data-testid="signup-form-submit-btn"
        >
          {register.isPending ? 'Creating your account…' : 'Create account'}
        </Button>
      </form>
    </Form>
  )
}
