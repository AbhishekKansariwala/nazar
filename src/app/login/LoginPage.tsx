'use client';
import { Column, Loading } from '@nazar/ui';
import { useRouter } from 'next/navigation';
import { type PropsWithChildren, useEffect } from 'react';
import { useLoginQuery } from '@/components/hooks';
import { LoginIllustration } from '@/components/illustrations';
import { LoginForm } from './LoginForm';
import styles from './LoginPage.module.css';

export function LoginPageWrapper({ children }: PropsWithChildren) {
  const { user, isLoading } = useLoginQuery();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.replace('/');
    }
  }, [user, router]);

  if (isLoading || user) {
    return <Loading placement="absolute" />;
  }

  return (
    <main className={styles.page}>
      <section className={styles.art} aria-hidden="true">
        <div className={styles.artInner}>
          <LoginIllustration className={styles.illustration} />
          <p className={styles.tagline}>
            See your traffic clearly, without spying on your visitors.
          </p>
          <ul className={styles.points}>
            <li>No cookies or fingerprinting</li>
            <li>Self-hosted, your data stays yours</li>
            <li>Plain-language weekly insights</li>
          </ul>
        </div>
      </section>
      <Column className={styles.formSide} alignItems="center" justifyContent="center">
        <div className={styles.formCard}>{children}</div>
      </Column>
    </main>
  );
}

export function LoginPage() {
  return (
    <LoginPageWrapper>
      <LoginForm />
    </LoginPageWrapper>
  );
}
