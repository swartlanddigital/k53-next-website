import { InstallLink } from "../campaign-links";
import { siteMetadata } from "../seo";
import type { Metadata } from "next";
import { APP_URL, Footer, Header, PageHero } from "../components";

export const metadata: Metadata = siteMetadata({
  title: "Support",
  description: "Get support for the K53 Next learner’s licence study app.",
  alternates: { canonical: "/support/" },
});

export default function Page() {
  return <><Header/><main id="main"><PageHero eyebrow="WE’RE HERE TO HELP" title="K53 Next support." lede="Help with signing in, study progress, questions, account deletion and technical issues."/><article className="content-page"><div className="shell narrow prose">
    <h2>Contact support</h2><p>Email <a href="mailto:info@swartlanddigital.co.za?subject=K53%20Next%20support">info@swartlanddigital.co.za</a> with a short description of the problem. Include the device you are using and, if relevant, the page or question where it happened. Do not send your password.</p>
    <h2>Before you contact us</h2><ul><li>Check that you have an active internet connection.</li><li>Close and reopen the app, then try again.</li><li>Install the latest available app update.</li><li>Try the <InstallLink href={APP_URL}>K53 Next web app</InstallLink> if the Android app is temporarily unavailable.</li></ul>
    <h2>iPhone installation and notifications</h2><p>Use our <a href="/iphone/">iPhone installation guide</a> to add K53 Next from Safari to your Home Screen. Open the installed app and tap the bell to choose reminders and app updates. Each device needs its own notification permission.</p><h2>Account and privacy requests</h2><p>See our <a href="/delete-account/">account-deletion instructions</a> or <a href="/privacy/">Privacy Policy</a> for data and privacy requests.</p>
    <h2>Official testing enquiries</h2><p>K53 Next is an independent study tool. For bookings, licence applications, fees or official test rules, contact the relevant Driving Licence Testing Centre or provincial licensing authority.</p>
  </div></article></main><Footer/></>;
}
