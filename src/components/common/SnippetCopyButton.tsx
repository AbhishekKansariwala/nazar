import { Button, Icon, Text } from '@nazar/ui';
import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from '@/components/icons';

export interface SnippetCopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  ariaLabel?: string;
}

/** A labelled one-click copy button that confirms the copy for a moment. */
export function SnippetCopyButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied',
  ariaLabel,
}: SnippetCopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }

    setCopied(true);

    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Button
      size="sm"
      variant={copied ? 'quiet' : 'outline'}
      onPress={handleCopy}
      aria-label={ariaLabel ?? label}
    >
      <Icon size="sm">{copied ? <Check /> : <Copy />}</Icon>
      <Text size="sm" aria-live="polite">
        {copied ? copiedLabel : label}
      </Text>
    </Button>
  );
}
