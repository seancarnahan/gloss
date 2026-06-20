import { Link } from "@remix-run/react";
import { Eyebrow } from "~/ui/components/component-library/common/foundations/eyebrow";
import { OnboardingSplit } from "~/ui/components/onboarding/onboarding-split";

/** 00a — Sign in. Google auth isn't wired yet, so the button advances to 00b. */
export default function OnboardingSignIn() {
  return (
    <OnboardingSplit className="max-w-[420px]">
      <Eyebrow>Welcome</Eyebrow>
      <h2 className="mt-3 font-serif text-[40px] font-medium leading-[1.05] text-gloss-ink">
        Start your shelf.
      </h2>
      <p className="mt-2 font-serif text-[18px] italic text-gloss-quill">
        Free. Your reviews are yours.
      </p>

      <Link
        to="/onboarding/00b"
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-[10px] border border-gloss-line bg-gloss-leaf p-3.5 font-sans text-[15px] font-semibold text-gloss-ink transition-colors hover:border-gloss-leather/60"
      >
        <GoogleGlyph />
        Continue with Google
      </Link>

      <p className="mt-5 font-sans text-[12px] leading-[1.5] text-gloss-dust-soft">
        By continuing you agree to the Terms and Privacy Policy.
      </p>
    </OnboardingSplit>
  );
}

function GoogleGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" className="shrink-0">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
        fill="#EA4335"
      />
    </svg>
  );
}
