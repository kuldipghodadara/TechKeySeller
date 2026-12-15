import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, List, Section } from "../LegalPage";
import { APP_NAME, BASE_PATH, CONTACT_EMAIL } from "../content";

export const metadata: Metadata = {
  title: `${APP_NAME} Privacy Policy`,
  description: `How the ${APP_NAME}{" "}Android app handles your Meesho login, photos, videos and claim data. No servers, no ads, no tracking.`,
  alternates: { canonical: `https://www.labelprime.in${BASE_PATH}/privacy` },
};

export default function PrivacyPolicyPage() {
  const mail = (
    <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#4C31B9] hover:underline">
      {CONTACT_EMAIL}
    </a>
  );
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what information the {APP_NAME}{" "}Android app (&quot;the
          app&quot;) handles and how. The app is made by labelprime (&quot;we&quot;,
          &quot;us&quot;), Gujarat, India. In short: <strong>the app has no server of its
          own</strong>. Your data stays on your phone and is sent only to Meesho when you
          ask the app to do something on your supplier account.
        </p>
      }
    >
      <Section title="1. Information the app handles">
        <List>
          <li>
            <strong>Meesho login session.</strong>{" "}You sign in on Meesho&apos;s own login
            page inside the app. Your password and OTP go only to Meesho and are never
            stored by the app. After you sign in, the app keeps the session (cookies and
            tokens) encrypted on your device using Android&apos;s secure storage, so it can
            talk to the Meesho supplier panel for you.
          </li>
          <li>
            <strong>Supplier account details</strong>, such as your supplier name and ID,
            so you can switch between linked accounts.
          </li>
          <li>
            <strong>Order and return information</strong> fetched from your Meesho
            account, such as AWB numbers, order and return details, claim status and
            return delivery OTPs. These are stored in a local database on your phone.
          </li>
          <li>
            <strong>Photos and videos</strong>{" "}you capture or pick for a claim (waybill,
            packet barcode, product images and the unboxing video). They are stored in
            the app&apos;s private storage on your phone.
          </li>
          <li>
            <strong>App settings</strong>, such as your language and whether videos are
            recorded with sound.
          </li>
        </List>
      </Section>

      <Section title="2. Permissions">
        <List>
          <li>
            <strong>Camera</strong>: to scan AWB barcodes and to take claim photos and
            videos.
          </li>
          <li>
            <strong>Microphone</strong>: only to record sound with the unboxing video. You
            can turn sound off before recording, and the app then does not use the
            microphone.
          </li>
          <li>
            <strong>Internet</strong>: to talk to Meesho and to check for app updates.
          </li>
        </List>
        <p>
          The app does not ask for access to your whole photo gallery. When you pick an
          existing photo or video, Android&apos;s own picker gives the app only the file
          you choose.
        </p>
      </Section>

      <Section title="3. How the information is used and shared">
        <List>
          <li>
            <strong>Meesho.</strong>{" "}When you sync claims, view return OTPs or submit a
            claim, the app sends the needed data, including your photos and video, directly
            from your phone to Meesho&apos;s supplier panel. Meesho handles that data under
            its own privacy policy.
          </li>
          <li>
            <strong>Update checks.</strong> The app asks Google Play whether a newer
            version exists, and reads a small public file on labelprime.in that lists the
            minimum supported version. No personal data is sent. Like any website, our
            hosting provider may log basic request details such as IP address.
          </li>
        </List>
        <p>
          We do <strong>not</strong> receive your Meesho data, photos or videos on any
          server. The app contains no advertising, analytics or tracking SDKs. We do not
          sell or rent any data.
        </p>
      </Section>

      <Section title="4. Storage, retention and deletion">
        <p>Everything the app stores stays on your phone until you remove it:</p>
        <List>
          <li>Delete a draft claim to remove its photos and video.</li>
          <li>Log out of or remove a linked account (Settings, then Manage Meesho accounts) to delete its saved login session.</li>
          <li>Clear the app&apos;s storage or uninstall the app to delete all of its data.</li>
        </List>
        <p>
          Because we hold none of your data, there is nothing for us to delete on our
          side. Data you have already submitted to Meesho is kept by Meesho under its own
          policies.
        </p>
      </Section>

      <Section title="5. Security">
        <p>
          Login sessions are encrypted with Android&apos;s secure key storage, each linked
          account is kept separate, and all traffic to Meesho uses HTTPS. No method of
          storage is perfectly secure, so please keep your phone locked.
        </p>
      </Section>

      <Section title="6. Children">
        <p>
          The app is a business tool for Meesho suppliers and is not meant for anyone
          under 18. We do not knowingly handle children&apos;s data.
        </p>
      </Section>

      <Section title="7. Your rights">
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023 and similar laws, you
          can ask about, correct or erase your personal data. Since the app keeps your
          data only on your device, you can do this yourself as described above. For
          anything else, contact us.
        </p>
      </Section>

      <Section title="8. Changes to this policy">
        <p>
          If the way the app handles data changes, we will update this page and the date
          above. Important changes will also be shown in the app.
        </p>
      </Section>

      <Section title="9. Contact">
        <p>Questions about this policy or your data: {mail}</p>
        <p>
          See also the{" "}
          <Link href={`${BASE_PATH}/terms`} className="font-semibold text-[#4C31B9] hover:underline">
            Terms of Use
          </Link>
          .
        </p>
      </Section>
    </LegalPage>
  );
}
