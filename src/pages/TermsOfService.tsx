import LegalLayout from '@/components/legal/legal-layout'
import { TERM_OF_SERVICE_PATH } from '@/constants/routes'
import { ROUTE_META } from '@/content/route-meta'

import { TERMS_TH } from '@/content/legal-th'
import { PLANS, formatPrice } from '@/content/pricing'
import { LEGAL_CONTACT, SOCIAL, SUPPORT_EMAIL } from '@/content/site'
import { useLanguage } from '@/hooks/use-language'

const plans = PLANS.map(
  ({ name, monthly, yearly }) =>
    `- **${name}** — ${formatPrice(monthly)} THB per month or ${formatPrice(yearly)} THB per year`,
).join('\n')
const email = `[${SUPPORT_EMAIL}](mailto:${SUPPORT_EMAIL})`
const socials = SOCIAL.map(([name, url]) => `[${name}](${url})`).join(' and ')

const content = `
### 1. The short of it

Veil is an independent project run by a team of four. The service provider is **${LEGAL_CONTACT.en.name}**, referred to in these terms as “Veil”, “we” or “us”. By creating an account or using the service, you agree to these terms with the service provider.

Under Thailand's **Electronic Transactions Act B.E. 2544 (2001)**, accepting these terms electronically is as binding as signing them on paper.

If you disagree with something here, the honest answer is not to use Veil — but write to support@veil.in.th first, because we would rather hear it.

### 2. What Veil offers

Veil is a workspace for groups. In a Space, members can chat in channels and threads, meet by voice or video, share a screen, plan events, publish blog posts, answer forum questions, draw on a whiteboard and assign tasks. Home and Inbox bring activity together. People helps you find people you share Spaces with. Files lets you return to attachments you have saved. You can also start a private conversation or call.

Personal subscriptions apply to one account. Space subscriptions apply to a specific Space and make the plan’s features available to its members. Prices are in Thai baht (THB).

${plans}

Free plans carry no fee. Paid plans have a fixed monthly or yearly price, with no per-seat fees or automatic overage charges. In [Veil](https://app.veil.in.th), you can compare features and see the price for your account or Space before confirming payment.

### 3. Your account

- You must be at least 13 years old. If you are a minor under Thai law, you confirm that a parent or guardian has agreed to these terms on your behalf where their consent is required.
- Give us a real email address. It is how we verify the account and how we reach you if something is wrong.
- Keep your credentials to yourself. Anything done through your account is treated as done by you.
- Sign-in runs through Veil's own OpenID Connect provider. Turning on two-factor authentication is strongly recommended and takes about a minute.
- Tell us at support@veil.in.th if you think someone else is in your account.

### 4. Devices and recovery

You can sign in on more than one device. Keep your email, sign-in methods and authorised devices secure. If you lose a device, review your sessions and revoke its access. Revoking access cannot remove copies someone has already saved.

Recovering access to your account and restoring encrypted history are separate steps. Veil offers device approval and PIN-protected recovery for encrypted history. If you lose the devices and recovery information needed to open that history, support cannot recreate it for you.

### 5. Your content and who can use it

You retain the rights you hold in what you write, draw and upload. You give Veil limited, non-exclusive permission to store, process and deliver that content to provide the features you use. This includes displaying a file to a channel or sending information to an app when you request an action. That permission ends when the content is deleted. We do not use your content for advertising or model training.

Share only material you have the right to share, including when you upload information about another person or share your screen on a call. Check the audience before posting. People in a shared channel can include members of another Space. Recipients can save copies, and an external service may retain information you send to it.

Private chats and Space chats using MLS are end-to-end encrypted. The [Privacy Notice](/privacy-policy#section-4) explains where that protection applies, what is encrypted with keys Veil manages instead, and what information Veil still needs to deliver the service.

### 6. What you may not do with Veil

Thai law applies to what you do here, in particular the **Computer Crime Act B.E. 2550 (2007)** as amended. You may not use Veil for:

- Anything unlawful under Thai law or the law where you are
- Content that offends the monarchy, or that is otherwise prohibited from publication under Thai law
- Harassment, threats, stalking, or targeting someone to make them miserable
- Sexual content involving minors, in any form, ever
- Malware, phishing, or attempting to access other people's accounts or our systems without authorisation
- Spam, mass unsolicited invitations, fraud or scams
- False data likely to damage another person, the public or national security
- Scraping, load-testing or otherwise straining the service on purpose
- Reselling Veil or passing it off as your own product

### 7. Running a Space

Space owners and authorised members manage invitations, roles, channel access, retention settings and connected apps. If you manage a Space, give access only to people and services entitled to receive its information. Treat invite links, webhook URLs and app credentials as secrets. Review permissions when a member leaves or a partnership ends.

An app connection belongs to the Space. Depending on the permissions granted, members can use it to preview a linked resource, send an action to a provider or bring updates into a channel. The provider’s terms and privacy policy apply to data it receives. Removing a connection stops future use through that connection. Copies already delivered to the provider or a recipient may remain.

Space moderators may act on reports under their Space rules. Veil may investigate reports, including evidence the reporter chooses to share, and take action under these terms. Where a competent authority issues a lawful order, we comply to the extent we are legally required and technically able.

### 8. Availability

We run Veil carefully, but it is a small project, not a company, and we do not promise uninterrupted service. Things go down, maintenance happens, and features change. For anything where an outage would genuinely hurt you, keep your own copy of what matters.

### 9. Suspension and ending things

You can delete your account whenever you like, from within the app. Deletion is scheduled fourteen days after your request. Signing back in during that window cancels it. Shared messages, recipients’ copies and certain historical records can remain after your account closes. See [retention and deletion](/privacy-policy#section-7).

A paid plan ends when the account it belongs to is finally deleted, or when the Space it belongs to is deleted, and Veil stops billing it. Deleting an account or a Space does not refund the time left on a plan, except under the refund rules in [section 14](#section-14).

We may suspend or close an account that breaks these terms, or where keeping it open would put other people or the service at risk. Where it is possible and sensible, we will tell you why.

### 10. No warranty, and limits on what we owe you

Veil is provided as it is, without warranties of any kind. To the fullest extent Thai law allows, we are not liable for indirect or consequential losses, for lost data or lost profits, or for anything arising from your use of a free service.

Nothing here removes rights you have that cannot be waived. In particular, this section does not limit liability for wilful misconduct or gross negligence, and any term that would be unenforceable under the **Unfair Contract Terms Act B.E. 2540 (1997)** applies only so far as that Act permits.

### 11. Changes to these terms

If we change something significant, we will tell you in the app or by email before it takes effect. Continuing to use Veil after that means you accept the new version. The date at the top is always the current one.

### 12. Governing law and disputes

These terms are governed by the laws of the **Kingdom of Thailand**. We would rather sort a problem out by email than in a courtroom, so please write to us first. If that fails, the courts of Thailand have jurisdiction.

This does not affect any right you have to bring a complaint to a Thai consumer protection authority, or to the Office of the Personal Data Protection Committee for anything concerning your personal data.

### 13. Contact

Email ${email} or use the [contact form](/contact). You can also find Veil on ${socials}.

**Postal contact:** ${LEGAL_CONTACT.en.name}, ${LEGAL_CONTACT.en.address.join(', ')}.

### 14. Payment, cancellation and refunds

**Payment and access.** Stripe processes payments over an encrypted connection, and card details go directly to Stripe. The app shows the amount, billing interval and renewal date before you confirm your purchase. This is a digital service. Access begins for your account or Space once payment is confirmed. Prices are the final amounts in Thai baht. Veil is not yet registered for VAT, so no VAT is added and Veil does not issue tax invoices. You receive a receipt for each payment.

**Automatic renewal.** Paid plans renew monthly or yearly until you turn renewal off. Check the app for the renewal date and price that apply to your plan.

**How to cancel.** For a personal plan, open **Settings → Subscriptions**. For a Space plan, the Space owner can open **Space Settings → Subscriptions**. Cancel before the next billing period to stop the next charge. Paid access continues until the current period ends, then the account or Space returns to its free plan and the applicable limits and retention rules take effect. If you cannot access the app, email ${email}.

**Refunds.** You can have a payment refunded in full if you ask within seven days of the charge. This applies to a first payment, a monthly renewal and a yearly renewal alike. Each person has one such refund: it counts personal and Space plans together, and signing up again with the same email does not bring it back. To ask, open **Settings → Subscriptions** and choose **Request refund** beside the plan. Space plans you own are listed there too. The button appears only while the charge is inside the seven days and your refund is still available. The plan ends as soon as the refund is issued, and the account or Space returns to its free plan and the applicable limits and retention rules take effect. Veil refunds through Stripe to the original payment method, and the time for the credit to appear depends on your payment provider.

Duplicate or erroneous charges and refunds the law requires are handled separately. They do not use up your one refund, and the seven-day limit does not apply to them. Email ${email} with your account email, plan and receipt reference if available. Avoid sending full card numbers, security codes or passwords.

Ordinary cancellation outside the seven days does not qualify for a prorated refund for unused time. If a payment is reversed through your bank or card issuer and Veil loses the dispute, the plan that payment covered ends.

**Thai consumer rights.** If the right to cancel under section 33 of Thailand’s Direct Sales and Direct Marketing Act B.E. 2545 (2002) applies, you may send written notice by email within seven days after receiving the service. Veil will issue a full refund within fifteen days after receiving the notice, as required by section 36. This refund does not use up your one refund above. Other rights and remedies available under Thai law still apply.
`

export default function TermsOfService() {
  const { language, t } = useLanguage()
  return (
    <LegalLayout
      title={t('ข้อกำหนดการให้บริการ', 'Terms of Service')}
      description={ROUTE_META[TERM_OF_SERVICE_PATH][language].description}
      path={TERM_OF_SERVICE_PATH}
      lastUpdated="2026-12-23"
      content={t(TERMS_TH, content)}
      summary={
        <>
          <p>
            {t(
              'คุณต้องมีอายุอย่างน้อย 13 ปี และยังคงมีสิทธิในเนื้อหาที่คุณแชร์',
              'You must be at least 13 to use Veil. You keep your rights in the work you share.',
            )}
          </p>
          <p>
            {t(
              'แพ็กเกจส่วนตัวและแพ็กเกจ Space แยกกัน แพ็กเกจแบบชำระเงินต่ออายุอัตโนมัติจนกว่าจะยกเลิก ขอคืนเงินเต็มจำนวนได้ภายใน 7 วัน คนละหนึ่งครั้ง',
              'Personal and Space plans are separate. Paid plans renew until you cancel. You can ask for a full refund within 7 days, once per person.',
            )}
          </p>
          <p>
            <a href="#section-14">
              {t('ดูวิธียกเลิกแพ็กเกจและเงื่อนไขคืนเงิน', 'See how to cancel or request a refund')}
            </a>
          </p>
        </>
      }
    />
  )
}
