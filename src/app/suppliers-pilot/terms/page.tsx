import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, List, Section } from "../LegalPage";
import { APP_NAME, BASE_PATH, CONTACT_EMAIL } from "../content";

export const metadata: Metadata = {
  title: `${APP_NAME} Terms of Use`,
  description: `The terms that apply when you use the ${APP_NAME}{" "}Android app for Meesho return claims.`,
  alternates: { canonical: `https://www.labelprime.in${BASE_PATH}/terms` },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={
        <p>
          These terms apply when you use the {APP_NAME}{" "}Android app (&quot;the app&quot;),
          made by labelprime (&quot;we&quot;, &quot;us&quot;), Gujarat, India. By installing
          or using the app, you agree to them. If you do not agree, please do not use the
          app.
        </p>
      }
    >
      <Section title="1. What the app does">
        <p>
          The app helps Meesho suppliers prepare and file return claims: scanning AWB
          barcodes, capturing evidence photos and unboxing videos, writing claim
          descriptions, viewing return OTPs and submitting claims to the Meesho supplier
          panel from their phone.
        </p>
      </Section>

      <Section title="2. Independent app">
        <p>
          {APP_NAME} is an independent product. It is <strong>not affiliated with,
          endorsed by or sponsored by Meesho</strong>. Meesho&apos;s name is used only to
          describe the service the app works with. Meesho can change its website or
          systems at any time, which may stop some features from working until we update
          the app.
        </p>
      </Section>

      <Section title="3. Your Meesho account">
        <List>
          <li>
            You may only link supplier accounts that you own or are authorised to manage.
          </li>
          <li>
            You remain bound by Meesho&apos;s own supplier terms and policies, and you are
            responsible for every action taken on your account through the app.
          </li>
          <li>
            The app acts only when you tell it to. It does not submit claims on its own.
          </li>
        </List>
      </Section>

      <Section title="4. Honest claims">
        <p>
          You are responsible for the accuracy of every claim, photo, video and
          description you submit. Do not use the app to file false, edited or misleading
          claims. Whether a claim is approved is decided only by Meesho, and we do not
          guarantee any outcome or payout.
        </p>
      </Section>

      <Section title="5. Acceptable use">
        <List>
          <li>Do not use the app for anything unlawful or fraudulent.</li>
          <li>Do not try to overload, disrupt or misuse Meesho&apos;s or our systems through the app.</li>
          <li>Do not copy, resell, modify or reverse-engineer the app, except where the law allows it.</li>
        </List>
      </Section>

      <Section title="6. Updates">
        <p>
          We may release updates to fix problems, follow changes on Meesho&apos;s side or
          add features. Some updates may be required, and older versions may stop working
          until you update.
        </p>
      </Section>

      <Section title="7. Privacy">
        <p>
          How the app handles your data is explained in the{" "}
          <Link href={`${BASE_PATH}/privacy`} className="font-semibold text-[#4C31B9] hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </Section>

      <Section title="8. Intellectual property">
        <p>
          The app, its name, logo and design belong to labelprime. These terms give you a
          personal, non-transferable right to use the app for your own business.
        </p>
      </Section>

      <Section title="9. No warranty">
        <p>
          The app is provided &quot;as is&quot; and &quot;as available&quot;. We do our best
          to keep it working, but we do not promise that it will always be available,
          error-free or compatible with every change Meesho makes.
        </p>
      </Section>

      <Section title="10. Limitation of liability">
        <p>
          To the extent the law allows, labelprime is not liable for any indirect or
          consequential loss, rejected claims, lost payouts, account action taken by
          Meesho, or loss of data on your device arising from use of the app.
        </p>
      </Section>

      <Section title="11. Ending use">
        <p>
          You can stop using the app at any time by uninstalling it. We may stop offering
          the app, or block access for anyone who breaks these terms.
        </p>
      </Section>

      <Section title="12. Governing law">
        <p>
          These terms are governed by the laws of India. Any dispute will be handled by
          the courts in Gujarat, India.
        </p>
      </Section>

      <Section title="13. Changes and contact">
        <p>
          We may update these terms. The date at the top shows the latest version, and
          continued use of the app means you accept the updated terms. Questions:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#4C31B9] hover:underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </Section>
    </LegalPage>
  );
}
