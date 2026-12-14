import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { AboutShell } from "@/components/about-shell";

export const metadata = {
  title: "Privacy Policy — SMC Private Wealth",
  description: "How SMC Private Wealth collects, uses and safeguards your information.",
};

const CLAUSES = [
  "SMC Private Wealth (hereinafter referred to as “we” “or” “our” or “us”) is committed to protecting the privacy of its users and acknowledges the expectations of its customers (hereinafter referred to as “customer” or “you” “your”) with regard to privacy, confidentiality and security of the customer information including the personal information and sensitive information (hereinafter referred to as the “Customer Information”) that will be shared by the customer with us from time to time. This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you visit our website, including any other media form, media channel, mobile website, or mobile application related or connected thereto. Security of the Customer Information and preventing any misuse thereof is on top priority of SMC Private Wealth. While serving our customers, we are committed towards ensuring the security and protection of our customers and their information and accordingly, we have taken all reasonable measures which are in line with the standard industry practice to protect and secure the confidentiality of the Customer Information and its transmission through SMC Private Wealth’s website.",
  "By using our website and/or registering yourself with us, you hereby authorize us, our affiliates including our associate partners to contact you via email or phone call or SMS to offer/provide product related services opted by you or for the products we deal into, for imparting product knowledge, offer promotional offers running on SMC Private Wealth’s website & offers offered by the associated third parties irrespective of any registration made under DND service.",
  "We may collect information about you in a variety of ways. The information we may collect includes: Personal Data — personally identifiable information, such as your name, email address, and phone number, when you voluntarily submit it through the Site. Financial Data — financial information, such as your investment preferences or portfolio details, to provide you with portfolio management services. Usage Data — information about how you interact with our website, including your IP address, browser type, pages viewed, and other usage data. Cookies — we may use cookies and similar tracking technologies to track activity on our website and hold certain information.",
  "SMC Private Wealth will not sell or rent customer information to any third party except as provided herein. SMC Private Wealth shall be authorized to share the Customer Information with our affiliates and channel partners, on need to know basis and in such a case customer consent is implied.",
  "We reserve the right to share or disclose the Customer Information when we determine in our sole discretion, that the disclosure of such information is necessary or appropriate under the law for the time being in force or in order to investigate, prevent or take action regarding legal activities, suspected fraud or involving potential threats to physical safety of any person.",
  "If the site provides links to web sites and access to content, products and services from third parties, including users, advertisers, and affiliates of the Site, you agree that SMC Private Wealth is not responsible for the availability of, and content provided on, third party web sites. There are a number of products or services being offered by third parties on our websites. If you choose to apply for these products or services and disclose information to these providers, then use of your information is governed by their privacy policies and you are requested to peruse the policies posted by other web sites regarding privacy and other topics before use. We shall not be responsible for their privacy practices. We shall not be responsible for any loss or damage of any sort which you may incur from dealing with any third party.",
  "If your registration information provided to us has changed, you may update it by emailing us at contactus@smcwealth.com. For any grievance or complaint, questions, comments, concerns or feedback in relation to the processing of information or regarding this Privacy and Security Policy or any other privacy or security concern, send an email to grievance@smcwealth.com.",
  "We aim to protect your information, however, please be aware that no method of transmission over the internet, or method of electronic storage, is 100% secure and we cannot guarantee absolute security. However, to protect the interest of the customers, we may change/amend the statements to this privacy policy. We may also occasionally update this privacy policy to reflect changes in our practices concerning the collection and use of your information. As a result, we encourage you to review the privacy policy before accessing the websites or otherwise furnishing the data to us.",
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <AboutShell
        title="Privacy Policy"
        intro="How we collect, use, disclose and safeguard your information when you use our website and services."
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      >
        <ol className="mx-auto max-w-3xl list-decimal space-y-5 pl-5">
          {CLAUSES.map((clause, i) => (
            <li key={i} className="pl-2 text-[15px] leading-7 text-slate-700 marker:font-bold marker:text-[#082b4c]">
              {clause}
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-[#f5f5f4] p-6 text-sm leading-6 text-slate-600">
          <p className="font-bold text-slate-900">Grievances & updates</p>
          <p className="mt-1.5">
            Update your registration details at{" "}
            <a href="mailto:contactus@smcwealth.com" className="font-semibold text-[#082b4c] hover:underline">
              contactus@smcwealth.com
            </a>{" "}
            and send privacy grievances to{" "}
            <a href="mailto:grievance@smcwealth.com" className="font-semibold text-[#082b4c] hover:underline">
              grievance@smcwealth.com
            </a>
            .
          </p>
        </div>
      </AboutShell>
      <SiteFooter />
    </div>
  );
}
