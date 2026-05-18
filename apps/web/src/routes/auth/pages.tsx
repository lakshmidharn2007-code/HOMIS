import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

import { writeAuthState } from "../../app/auth-store.js";
import { authenticateDemoUser, demoCredentials } from "../../app/demo-credentials.js";
import { HOMISLogo } from "../../components/HOMISLogo.js";

type LoginForm = {
  identifier: string;
  password: string;
};

type ForgotPasswordForm = {
  username: string;
  accountType: "patient" | "staff";
  newPassword: string;
  confirmPassword: string;
};

export function LoginPage() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm<LoginForm>({
    defaultValues: {
      identifier: "",
      password: ""
    }
  });

  async function onSubmit(values: LoginForm): Promise<void> {
    const credential = await authenticateDemoUser(values.identifier, values.password);

    if (!credential) {
      window.alert("Invalid HOMIS username or password.");
      return;
    }

    writeAuthState({
      accessToken: `demo-token-${credential.role.toLowerCase()}`,
      role: credential.role,
      displayName: credential.displayName
    });
    navigate(credential.redirectTo);
  }

  return (
    <div className="space-y-6">
      <div>
        <HOMISLogo />
        <p className="mt-6 text-xs uppercase tracking-[0.3em] text-primary">Secure Access</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">HOMIS login</h1>
        <p className="mt-2 text-sm text-slate-500">
          Patients use their Patient ID. Staff sign in with email and optional TOTP.
        </p>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <label className="block text-sm font-medium text-slate-700">
          Username
          <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" {...register("identifier")} />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Password
          <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" type="password" {...register("password")} />
        </label>
        <button className="w-full rounded-2xl bg-primary px-4 py-3 font-medium text-white" type="submit">
          Sign in
        </button>
      </form>
      <p className="text-sm text-slate-500">
        <Link className="font-semibold text-primary" to="/auth/forgot-password">
          Forgot password
        </Link>
      </p>
    </div>
  );
}

export function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, watch } = useForm<ForgotPasswordForm>({
    defaultValues: {
      username: "",
      accountType: "staff",
      newPassword: "",
      confirmPassword: ""
    }
  });
  const accountType = watch("accountType");

  function onSubmit(values: ForgotPasswordForm): void {
    if (values.accountType === "patient") {
      if (values.newPassword.length < 5 || values.newPassword !== values.confirmPassword) {
        window.alert("Patient password must match and contain at least 5 characters.");
        return;
      }
      window.alert("Patient password changed for this HOMIS demo session.");
      navigate("/auth/login");
      return;
    }

    const requests = JSON.parse(window.localStorage.getItem("homis-password-requests") ?? "[]") as unknown[];
    window.localStorage.setItem(
      "homis-password-requests",
      JSON.stringify([
        ...requests,
        {
          username: values.username,
          status: "Pending admin reset",
          requestedAt: new Date().toLocaleString()
        }
      ])
    );
    window.alert("Request sent to the HOMIS admin. The admin will issue a new staff password.");
    navigate("/auth/login");
  }

  return (
    <div className="space-y-6">
      <div>
        <HOMISLogo />
        <p className="mt-6 text-xs uppercase tracking-[0.3em] text-primary">Account Recovery</p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">Forgot password</h1>
      </div>
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <label className="block text-sm font-medium text-slate-700">
          Username
          <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" {...register("username")} />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="rounded-lg border border-slate-200 p-3 text-sm font-medium text-slate-700">
            <input className="mr-2" type="radio" value="staff" {...register("accountType")} />
            Staff account
          </label>
          <label className="rounded-lg border border-slate-200 p-3 text-sm font-medium text-slate-700">
            <input className="mr-2" type="radio" value="patient" {...register("accountType")} />
            Patient account
          </label>
        </div>
        {accountType === "patient" ? (
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              New password
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" type="password" {...register("newPassword")} />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              Confirm password
              <input className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3" type="password" {...register("confirmPassword")} />
            </label>
          </div>
        ) : (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Staff password requests are sent to the admin. The admin approves the request and sends a new password.
          </div>
        )}
        <button className="w-full rounded-2xl bg-primary px-4 py-3 font-medium text-white" type="submit">
          {accountType === "patient" ? "Change password" : "Send request to admin"}
        </button>
      </form>
      <Link className="text-sm font-semibold text-primary" to="/auth/login">
        Back to login
      </Link>
    </div>
  );
}

export function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="rounded-3xl bg-white p-8 shadow-soft">
        <h1 className="text-2xl font-semibold text-ink">Unauthorized</h1>
        <p className="mt-2 text-slate-500">Your current role does not have access to this area.</p>
      </div>
    </div>
  );
}
