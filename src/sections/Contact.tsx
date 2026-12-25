import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Code2, Copy, Briefcase } from 'lucide-react';

import Reveal from '../components/Reveal';
import { SplitText } from '../components/text';
import { profile } from '../data/profile';
import { socialLinks } from '../data/socialLinks';

const empty = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

type Field = keyof typeof empty;

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const copyTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current !== null) {
        window.clearTimeout(copyTimer.current);
      }
    };
  }, []);

  const messageBody = () =>
    `${form.message}\n\nFrom: ${form.name} (${form.email})`;

  const copy = async (value: string, done: string) => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }

      await navigator.clipboard.writeText(value);
      setStatus(done);
    } catch {
      setStatus(
        'Copying is unavailable in this browser. Please select the text and copy it manually.'
      );
    }
  };

  const copyEmail = async () => {
    if (!profile.email) return;

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable');
      }

      await navigator.clipboard.writeText(profile.email);

      setEmailCopied(true);
      setStatus('Email address copied.');

      if (copyTimer.current !== null) {
        window.clearTimeout(copyTimer.current);
      }

      copyTimer.current = window.setTimeout(() => {
        setEmailCopied(false);
        copyTimer.current = null;
      }, 4000);
    } catch {
      setStatus(
        'Copying is unavailable in this browser. Please select the email address and copy it manually.'
      );
    }
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const next: Partial<Record<Field, string>> = {};

    (Object.keys(empty) as Field[]).forEach((key) => {
      if (!form[key].trim()) {
        next[key] = `Please enter your ${key}.`;
      }
    });

    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }

    setErrors(next);

    const firstError = Object.keys(next)[0] as Field | undefined;

    if (firstError) {
      document.getElementById(`c-${firstError}`)?.focus();
      setStatus('');
      return;
    }

    if (profile.formEndpoint) {
      setBusy(true);
      setStatus('Sending your message...');

      try {
        const response = await fetch(profile.formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        setForm(empty);
        setErrors({});
        setStatus('Message sent successfully. Thank you!');
      } catch {
        setStatus(
          'Your message could not be sent. Your text is still here. Please try again or use email.'
        );
      } finally {
        setBusy(false);
      }

      return;
    }

    if (profile.email) {
      const gmailUrl = new URL('https://mail.google.com/mail/');
      gmailUrl.searchParams.set('view', 'cm');
      gmailUrl.searchParams.set('fs', '1');
      gmailUrl.searchParams.set('to', profile.email);
      gmailUrl.searchParams.set('su', form.subject);
      gmailUrl.searchParams.set('body', messageBody());

      window.open(gmailUrl.toString(), '_blank', 'noopener,noreferrer');

      setStatus(
        'Gmail compose should open in a new tab. Review your draft and press Send when ready.'
      );

      return;
    }

    setStatus(
      'The form is not connected to an inbox yet. You can copy your message below.'
    );
  }

  const updateField = (key: Field, value: string) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

    if (errors[key]) {
      setErrors((previous) => ({
        ...previous,
        [key]: undefined,
      }));
    }
  };

  const field = (key: Field, label: string, type = 'text') => (
    <div
      className={`field ${
        key === 'message' || key === 'subject' ? 'span' : ''
      }`}
      key={key}
    >
      <label htmlFor={`c-${key}`}>{label}</label>

      {key === 'message' ? (
        <textarea
          id={`c-${key}`}
          rows={5}
          value={form[key]}
          onChange={(e) => updateField(key, e.target.value)}
          aria-invalid={!!errors[key]}
          aria-describedby={errors[key] ? `e-${key}` : undefined}
        />
      ) : (
        <input
          id={`c-${key}`}
          type={type}
          autoComplete={
            key === 'name'
              ? 'name'
              : key === 'email'
                ? 'email'
                : 'off'
          }
          value={form[key]}
          onChange={(e) => updateField(key, e.target.value)}
          aria-invalid={!!errors[key]}
          aria-describedby={errors[key] ? `e-${key}` : undefined}
        />
      )}

      {errors[key] && (
        <p className="error" id={`e-${key}`}>
          {errors[key]}
        </p>
      )}
    </div>
  );

  const contactLinks = socialLinks.filter(
    (link) => link.icon === 'linkedin' || link.icon === 'github'
  );

  return (
    <section
      id="contact"
      className="contact"
      aria-labelledby="contact-h"
    >
      <div className="wrap">
        <Reveal as="h2" className="contact-title">
          <span id="contact-h">
            Have an idea?{' '}
            <SplitText text="Let’s make something meaningful." />
          </span>
        </Reveal>

        <div className="contact-grid">
          <div className="contact-info">
            <p className="contact-mail">
              {profile.email ? (
                <>
                  <a href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>

                  <button
                    type="button"
                    className={`round ${emailCopied ? 'is-copied' : ''}`}
                    onClick={copyEmail}
                    aria-label={
                      emailCopied
                        ? 'Email address copied'
                        : 'Copy email address'
                    }
                    title={emailCopied ? 'Copied' : 'Copy email address'}
                  >
                    {emailCopied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </>
              ) : (
                <span className="ph">Add your email address</span>
              )}
            </p>

            <ul className="socials contact-socials">
              {contactLinks.map((link) => {
                const Icon =
                  link.icon === 'linkedin' ? Briefcase : Code2;

                return (
                  <li key={link.label}>
                    {link.url ? (
                      <a
                        data-magnetic
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Icon size={20} />
                        {link.label}
                      </a>
                    ) : (
                      <span>
                        <Icon size={20} />
                        {link.label}
                        <span className="ph">link coming soon</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <form onSubmit={submit} noValidate>
            {field('name', 'Name')}
            {field('email', 'Email', 'email')}
            {field('subject', 'Subject')}
            {field('message', 'Message')}

            <div className="span form-foot">
              <button
                className="btn btn-solid"
                data-magnetic
                type="submit"
                disabled={busy}
              >
                {busy ? 'Sending...' : 'Send message'}
              </button>

              <p role="status" aria-live="polite">
                {status}
              </p>

              {status.startsWith('The form is not connected') && (
                <button
                  type="button"
                  className="btn btn-small"
                  onClick={() =>
                    copy(
                      `Subject: ${form.subject}\n\n${messageBody()}`,
                      'Message copied.'
                    )
                  }
                >
                  Copy message
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}