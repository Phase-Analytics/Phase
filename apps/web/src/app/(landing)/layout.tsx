import { ForceDarkTheme } from '@/components/force-dark-theme';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ForceDarkTheme>
      <div className="border-b bg-orange-500/10 px-4 py-2 text-center text-sm">
        Phase is joining{' '}
        <a
          className="font-medium underline underline-offset-4 hover:text-orange-500"
          href="https://invisit.dev"
          rel="noopener noreferrer"
          target="_blank"
        >
          invisit
        </a>
        . New sign-ups are closed; existing apps keep working.
      </div>
      {children}
    </ForceDarkTheme>
  );
}
