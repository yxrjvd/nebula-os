import LegalPage from '@/components/shared/LegalPage';

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="March 15, 2026">
      <p>
        This Privacy Policy explains how Nebula OS collects, uses, and protects your information when
        you use our service.
      </p>

      <h2>1. Information We Collect</h2>
      <p>We collect the following types of information:</p>
      <h3>Account information</h3>
      <p>Name, email, company, and billing details when you sign up.</p>
      <h3>Usage data</h3>
      <p>Logs, metrics, and analytics about how you interact with the platform.</p>
      <h3>Agent data</h3>
      <p>The inputs, outputs, and intermediate steps your agents process.</p>

      <h2>2. How We Use Information</h2>
      <p>
        We use your information to operate the service, improve product quality, communicate with you,
        and meet our legal obligations. We never sell your data, and we do not use customer data to
        train foundation models.
      </p>

      <h2>3. Data Security</h2>
      <p>
        Nebula is SOC 2 Type II certified. All data is encrypted at rest and in transit. Access is
        restricted on a need-to-know basis and logged for audit.
      </p>

      <h2>4. Data Retention</h2>
      <p>
        We retain account data for the duration of your subscription plus 90 days after termination.
        Agent run data is retained for 30 days by default and configurable on enterprise plans.
      </p>

      <h2>5. Your Rights</h2>
      <p>
        You may access, correct, export, or delete your data at any time. Email privacy@nebula-os.com
        to exercise these rights.
      </p>

      <h2>6. International Transfers</h2>
      <p>
        Your data may be processed in the United States and other countries where our infrastructure
        operates. We use standard contractual clauses for cross-border transfers.
      </p>

      <h2>7. Cookies</h2>
      <p>
        We use essential cookies to operate the service and optional analytics cookies you can control
        from your account settings.
      </p>

      <h2>8. Contact</h2>
      <p>
        For privacy questions, email privacy@nebula-os.com or write to our Data Protection Officer at
        548 Market St, San Francisco, CA 94104.
      </p>
    </LegalPage>
  );
}
