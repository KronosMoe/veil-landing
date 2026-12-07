import LegalLayout from '@/components/legal/legal-layout'
import { TERM_OF_SERVICE_PATH } from '@/constants/routes'
import { ROUTE_META } from '@/content/route-meta'

const content = `
### 1. The short of it

Veil is an independent project run by a small group of people. It is not a company. In these terms, “Veil”, “we” and “us” mean the people who build and run it. These terms are the agreement between you and Veil. By creating an account or using the service, you accept them.

Under Thailand's **Electronic Transactions Act B.E. 2544 (2001)**, accepting these terms electronically is as binding as signing them on paper.

If you disagree with something here, the honest answer is not to use Veil — but write to support@veil.in.th first, because we would rather hear it.

### 2. What Veil offers

Veil is a workspace for groups. In a Space, members can chat in channels and threads, meet by voice or video, share a screen, plan events, post announcements, answer questions, draw on a whiteboard and assign tasks. Home and Inbox bring activity together. People helps you find people you share Spaces with. Files lets you return to attachments you have saved. You can also start a private conversation or call.

Veil offers separate Personal subscriptions (Veil Free and Veil Plus) and Space subscriptions (Space Free, Space Team, and Space Business) billed in Thai Baht (THB) through Stripe. Core collaboration — including members, channels, roles, tasks, whiteboards, message history, and end-to-end encryption — carries no commercial limits. A personal subscription applies only to your account and does not upgrade Spaces you own; a Space subscription upgrades that specific Space for all its members. Fixed recurring subscriptions only: Veil does not charge per-seat fees or automatic overage charges. Upgrades take effect after Stripe confirms payment, and downgrades or cancellations take effect at the end of the current paid period without silently deleting your existing content.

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

Private chats and Space chats are end-to-end encrypted. The [Privacy Notice](/privacy-policy#section-4) explains where that protection applies, what is encrypted with keys Veil manages instead, and what information Veil still needs to deliver the service.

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

Email [support@veil.in.th](mailto:support@veil.in.th) or use the [contact form](/contact). Veil is also on [Facebook](https://facebook.com/veilapp) and [Instagram](https://instagram.com/veilapp) as **Veil App**. Veil has no office or postal address, so we do not take requests by post.
`

export default function TermsOfService() {
  return (
    <LegalLayout
      title="Terms of Service"
      description={ROUTE_META[TERM_OF_SERVICE_PATH].description}
      path={TERM_OF_SERVICE_PATH}
      lastUpdated="6 December 2026"
      content={content}
      summary={
        <>
          <p>You must be at least 13 to use Veil. You keep the rights to your work and choose whom to share it with.</p>
          <p>
            Space owners manage membership, channels and apps. Check who has access before sharing files, connecting a
            service or inviting another Space.
          </p>
          <p>
            Free and Team Spaces have different limits. These terms cover acceptable use, account closure and your
            rights under Thai law.
          </p>
        </>
      }
    />
  )
}
