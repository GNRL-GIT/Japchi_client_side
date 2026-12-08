import { Form, Head } from '@inertiajs/react';
import { Lock, Mail, User } from 'lucide-react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
};

export default function Register({ passwordRules }: Props) {
    return (
        <>
            <Head title="Create account - Japchi" />

            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="space-y-4"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor="name">Full name</Label>
                            <div className="relative">
                                <User className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    autoComplete="name"
                                    name="name"
                                    placeholder="Your full name"
                                    className="h-11 rounded-xl pl-10"
                                />
                            </div>
                            <InputError message={errors.name} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="email">Email address</Label>
                            <div className="relative">
                                <Mail className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    className="h-11 rounded-xl pl-10"
                                />
                            </div>
                            <InputError message={errors.email} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Lock className="absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
                                <PasswordInput
                                    id="password"
                                    required
                                    autoComplete="new-password"
                                    name="password"
                                    placeholder="Create a password"
                                    passwordrules={passwordRules}
                                    className="h-11 rounded-xl pl-10"
                                />
                            </div>
                            <InputError message={errors.password} />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="password_confirmation">
                                Confirm password
                            </Label>
                            <div className="relative">
                                <Lock className="absolute top-1/2 left-3.5 z-10 size-4 -translate-y-1/2 text-muted-foreground" />
                                <PasswordInput
                                    id="password_confirmation"
                                    required
                                    autoComplete="new-password"
                                    name="password_confirmation"
                                    placeholder="Re-enter your password"
                                    passwordrules={passwordRules}
                                    className="h-11 rounded-xl pl-10"
                                />
                            </div>
                            <InputError
                                message={errors.password_confirmation}
                            />
                        </div>

                        <div className="flex items-start gap-3 pt-1">
                            <input
                                type="checkbox"
                                id="privacy_consent"
                                name="privacy_consent"
                                required
                                value="1"
                                className="mt-1 size-4 accent-green-700"
                            />
                            <Label
                                htmlFor="privacy_consent"
                                className="text-sm leading-5 text-muted-foreground"
                            >
                                I agree that JapChi may use my name and email to
                                process my orders, as described in the Data
                                Privacy notice.
                            </Label>
                        </div>
                        <InputError message={errors.privacy_consent} />

                        <Button
                            type="submit"
                            className="h-11 w-full rounded-xl bg-green-700 text-base font-semibold text-white shadow-lg shadow-green-800/15 transition-colors hover:bg-green-800 disabled:opacity-70"
                            data-test="register-user-button"
                        >
                            {processing && <Spinner className="mr-2 size-4" />}
                            Create account
                        </Button>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = {
    title: 'Create your Japchi account',
    description: 'Join us for ramen, dimsum, and all your favorites.',
};
