import LegalLayout from '@/components/legal/legal-layout'
import { PRIVACY_POLICY_PATH } from '@/constants/routes'
import { ROUTE_META } from '@/content/route-meta'

import { PRIVACY_TH } from '@/content/legal-th'
import { LEGAL_CONTACT, SOCIAL } from '@/content/site'
import { useLanguage } from '@/hooks/use-language'

const socials = SOCIAL.map(([name, url]) => `[${name}](${url})`).join(' and ')

const content = `
This Privacy Notice is provided under the **Personal Data Protection Act B.E. 2562 (2019)** of Thailand, referred to here as the PDPA. It explains what personal data Veil collects, why, on what lawful basis, and how you can exercise the rights the PDPA gives you.

### 1. Who handles your information

**${LEGAL_CONTACT.en.name}** is the data controller for the Veil website and service and determines how personal data is used. In this notice, “Veil”, “we” and “us” refer to the data controller.

**Postal contact:** ${LEGAL_CONTACT.en.address.join(', ')}.

For privacy questions or a rights request, email [support@veil.in.th](mailto:support@veil.in.th) or use the [contact form](/contact). Veil is also on ${socials}.

### 2. What Veil collects and why

**Your account and devices.** To create and secure an account, Veil needs your email address, username and sign-in credentials. We store a password hash, verification records, and, if you set them up, authenticator or passkey credentials and hashed backup codes. Security records include device and session identifiers, sign-in IP addresses, device descriptions, timestamps and device authorisation or revocation. You can browse the public website without registering.

**Your profile and preferences.** You may provide a display name, photo, biography, name pronunciation, time zone or custom status. We use your profile and presence to identify you to other members. Settings include profile visibility, language, appearance, notification choices, Inbox personalisation and Space activity tracking. Turning off Space activity tracking stops new visits being saved for Home. Earlier visits remain. Hiding profile details hides your biography, pronunciation and local time from other members. Your name and avatar remain visible.

**Your work and conversations.** We handle the messages, replies, reactions, poll responses, uploads, saved Files, drawings, announcements, questions, tasks, assignments, event details and meeting interactions you create. Other people may also mention you, invite you, assign work to you or include information about you in a post or report.

**Delivery and activity.** We use Space and channel memberships, roles, invitations, recipient and device identifiers, timestamps, read state, mentions, task deadlines and notification preferences to determine who can receive an item and where it belongs in Inbox. For calls and meetings we process participant identifiers, connection and timing information, and the audio, video or screen content you choose to transmit. If you enable push notifications, we store the subscription or device token needed to deliver them. If you turn on **Email me what needs my attention**, we email you when something in your Inbox stays unread for 15 minutes while you are away. The email says who and where, never the message, and carries an unsubscribe link.

**Space administration and support.** We keep records of permissions, moderation reports and submitted evidence, decisions and administrative actions. Space insights use membership and posting activity to show counts and trends. If you contact support, we receive the contact details and correspondence you provide.

**Plans and billing.** If you subscribe to Veil Plus, Space Team or Space Business, Veil uses your account or Space, plan, billing interval, subscription status and payment or refund records to activate features, bill you, issue receipts and handle cancellation or refund requests. Veil stores Stripe customer, subscription and invoice references and the billing name, email, address and tax ID you provide for receipts. Veil also keeps a record of each refund: the amount, the date, the charge it refers to and a one-way hash of your email address. The hash lets Veil keep the one-refund rule if you delete your account and sign up again. Stripe receives card details directly through its payment system. Veil does not receive or store full card numbers or card security codes. See the [payment, cancellation and refund terms](/terms-of-service#section-14).

**Connected services.** When an authorised member connects an app, we process the provider and Space identifiers, connection credentials and permissions, configured channel routes and delivery or action records. Depending on the feature, this may include a resource link and its preview, task details being synchronised, or an incoming webhook payload.

**AI apps.** If you connect an AI app to Veil's MCP server, it can read or change your personal tasks and the tasks assigned to you, see or set your status and custom status, and see your unread private chats and personal task reminders, only with the permissions you approve. For an unread chat it sees who wrote, when and how many messages, never the message text. Veil keeps a short record of each request: which app, the action, the result and the time. You can see it and revoke access at any time in **Settings → AI & MCP**. What the app reads is available to that app, and its provider's policy applies.

Without information required by law or for the service agreement, we may be unable to create an account, verify your identity, activate a paid plan or issue the relevant billing documents.

### 3. Purposes and lawful bases

The PDPA requires a lawful basis for each purpose. Ours are:

- **Performance of a contract (s.24(3))** — creating and maintaining your account, delivering your messages, operating Spaces and channels, carrying calls, providing connected features you request, and handling subscriptions, cancellations, refunds and support.
- **Legitimate interests (s.24(5))** — keeping the service secure and available, keeping the one-refund rule from being sidestepped, retaining authentication records to detect unauthorised access, investigating reports, maintaining audit records, and diagnosing faults. We have weighed these against your rights and freedoms.
- **Consent (s.19)** — push notifications, the attention email, connecting an AI app, and any optional profile information you choose to provide. You may withdraw consent at any time under section 19 paragraph five, and withdrawal is as easy as giving it. Withdrawal does not affect processing carried out before it.
- **Legal obligation (s.24(6))** — where Thai law requires us to retain or disclose data.

Inbox personalisation helps organise your activity. We do not use your personal data for advertising or for automated decisions that produce legal effects.

### 4. What end-to-end encryption protects

**Private chats and supported Space chats are end-to-end encrypted** using Messaging Layer Security (MLS). This also covers threads and Cross-Space channels that use MLS. Only the devices in a conversation can read its messages and files. Veil stores and delivers them encrypted. A message sent before its chat switched to end-to-end encryption stays under the earlier key that Veil manages, and the app labels it.

Calls started from a private chat, and meetings in a Space that uses end-to-end encryption, are end-to-end encrypted too. Other meetings use transport encryption to the media service. In-call interactions such as polls, reactions and raised hands have a separate delivery path and do not share that protection.

Some content is encrypted with keys Veil manages rather than end to end: whiteboards, Task Board items, Blog posts and Forum titles. Channel names, thread titles and who voted in a poll are readable by Veil. When a message contains a link, Veil fetches that link to show a preview, so Veil can see the link.

Your devices accept new keys from the people you talk to automatically. You can compare safety numbers in the app if you want to be certain you are talking to the right devices.

Even in an encrypted conversation, Veil needs account and device identifiers, membership and delivery information to connect participants and route messages. A recipient can save what they see or choose to submit readable evidence in a report. Information you send to a connected service is available to that service.

Authorised devices hold the keys needed to open encrypted history. If you set up PIN-protected recovery, Veil stores encrypted recovery material. Keep your recovery information safe. Restoring access to your account alone may not restore your history.

### 5. Who can receive information

- **People you share with.** Conversation participants and members with channel access can receive what you share. In a cross-Space channel, this includes authorised members of the partner Space. People who share a Space with you can find you in People.
- **Space administrators and moderators.** Their permissions determine which membership details, reports, audit events and Space insights they can view. A report can include content the reporter chooses to disclose.
- **Service providers.** Email providers deliver verification, account, billing and attention messages. Browser or operating system push providers handle notifications if you enable them. Media services route calls, and object storage holds uploaded files. When you open the GIF picker, your device connects to KLIPY to load results. KLIPY receives your IP address and any search terms you enter.
- **Payment providers.** Stripe Payments (Thailand) Limited and parties involved in payment processing handle billing, receipts, refunds, fraud prevention and legal obligations. See [Stripe’s Privacy Policy](https://stripe.com/privacy).
- **AI apps.** An AI app you connect receives the tasks, status and inbox details its permissions allow. The app's provider handles that information under its own policy.
- **Apps and webhook destinations.** An enabled integration exchanges the information needed for the requested preview, action, event delivery or task sync. The external provider handles the information it receives under its own policy. Check the destination and permissions before connecting an app or sending content.
- **Authorities.** We may disclose information in response to a lawful order or other legal obligation.

We do not sell or rent personal data, use your content to train models, or use personal data for advertising.

When you use features such as push notifications, email, billing, GIF search or a connected app, the providers involved may process information outside Thailand. When Veil transfers personal data abroad, we apply the safeguards or other transfer basis required by sections 28 and 29 of the PDPA. You can ask us about the arrangements for a particular service.

### 6. Cookies, local storage and controls

Veil uses session cookies and locally stored credentials to sign you in. A client’s local database holds device encryption material and may retain conversation history. Local preferences include theme, layout and selected audio devices. The public website remembers your theme choice.

You can disable push notifications, adjust quiet hours, hide optional profile details, and change Inbox personalisation and Space activity settings. Removing browser or app data can also remove local keys or history. Check your recovery options before clearing a device.

### 7. Retention and account deletion

Account details and preferences are used while your account is active. Shared content generally remains available until it is deleted or its retention setting expires. A Space chat channel can expire messages after one day, seven days, one month, six months or one year. A saved attachment can remain in Files after its original message expires. Removing a post cannot erase a recipient’s download or a copy already sent to another service. Meeting interactions such as chat and polls are cleared when the meeting ends unless the room is set to keep its history.

We use session and security records to authenticate devices, investigate abuse and meet legal obligations. Session records (the sign-in IP address and a description of the device) and sign-in challenges are deleted 90 days after they expire. Records of requests from connected AI apps are deleted after 90 days. The Space audit history available to administrators depends on the plan. Its viewing window is 30 days on Space Free, 180 days on Space Team and 365 days on Space Business. Space attachments may be subject to the retention period of the plan or the settings of the Space. We retain transaction records after cancellation or account closure as needed for accounting or tax duties, refunds, disputes and legal claims. Refund records, including the one-way email hash, are kept on the same terms.

You can request account deletion in the app. Signing back in during the **14-day grace period** cancels the request. When deletion is finalised, Veil removes the active account, sessions, preferences, push subscriptions and Space memberships. Shared records may remain. A deleted-account record retains your account identifier, username, creation and deletion dates, and any legacy account key material held for that account. Other participants can see “Deleted account” on historical records.

### 8. Your rights under the PDPA

Subject to the conditions and exceptions in the Act, you have the right to:

- **Be informed** about the collection and use of your personal data (s.23)
- **Access** your personal data and obtain a copy (s.30)
- **Data portability** — receive your data in a machine-readable format, and have it transmitted onward where technically feasible (s.31)
- **Object** to processing carried out on the basis of legitimate interests (s.32)
- **Erasure**, including where you have withdrawn consent or the data is no longer necessary (s.33)
- **Restriction** of processing in the circumstances the Act specifies (s.34)
- **Rectification** of data that is inaccurate, incomplete, misleading or out of date (s.35)
- **Withdraw consent** at any time, where consent is our basis (s.19)
- **Lodge a complaint** with the Office of the Personal Data Protection Committee (s.73)

To get a copy of your data, open **Settings → Data & privacy** in Veil and choose **Download my data**. It downloads a machine-readable file of what Veil keeps about your account. End-to-end encrypted messages and files are not in it, because Veil cannot read them; they stay on your devices. For any other right, write to [support@veil.in.th](mailto:support@veil.in.th). You can also email us to make an access request. We may ask for information needed to verify your identity. We act within the periods required by law. For eligible access requests, we respond without delay and within 30 days of receipt. If we refuse a request, we explain and record the reason as required by law.

### 9. Security measures

We apply appropriate technical and organisational measures under section 37 of the Act, including encrypted connections, password hashing, optional two-factor authentication, device authorisation, role-based access controls and audit records of administrative actions. Where a data breach poses a risk to your rights and freedoms, we will notify the Office of the Personal Data Protection Committee without delay and, where feasible, within **72 hours** of becoming aware of it. If the risk is high, we will also notify affected people without delay and describe steps they can take.

### 10. Children

Veil is not intended for anyone under 13. Where a user is a minor under Thai law and consent is our lawful basis, section 20 of the Act may require the consent of a person holding parental responsibility. If we learn that we hold the personal data of a child under 13, we will delete it.

### 11. Changes to this notice

Where we make a material change, we will notify you through the application or by email rather than amending this page silently. The date shown above is always the version in force.

### 12. Contact and complaints

Write to [support@veil.in.th](mailto:support@veil.in.th) or use the [contact form](/contact) for any privacy question or to exercise a right. Veil is also on ${socials}. To get a copy of your data, use **Download my data** in Veil's settings; send any other rights request by email so we can reply to the address on your account.

You may lodge a complaint with the expert committee through the [Office of the Personal Data Protection Committee](https://www.pdpc.or.th/) under section 73.
`

export default function PrivacyPolicy() {
  const { language, t } = useLanguage()
  return (
    <LegalLayout
      title={t('ประกาศความเป็นส่วนตัว', 'Privacy Notice')}
      description={ROUTE_META[PRIVACY_POLICY_PATH][language].description}
      path={PRIVACY_POLICY_PATH}
      lastUpdated="2026-12-26"
      content={t(PRIVACY_TH, content)}
      summary={
        <>
          <p>
            {t(
              'Veil ใช้ข้อมูลบัญชี อุปกรณ์ และกิจกรรมเพื่อให้คุณเข้าสู่ระบบ ส่งข้อความ และเข้าถึงงานที่แชร์',
              'Veil uses account, device and activity data to sign you in, deliver conversations and control access to shared work.',
            )}
          </p>
          <p>
            {t(
              'Stripe ประมวลผลการชำระเงิน Veil ใช้ข้อมูลธุรกรรมเพื่อเปิดแพ็กเกจ ออกเอกสาร และจัดการคำขอคืนเงิน',
              'Stripe processes payments. Veil uses billing records to activate plans, issue receipts and handle refunds.',
            )}
          </p>
          <p>
            <a href="#section-8">
              {t(
                'ดูวิธีขอสำเนาข้อมูลหรือใช้สิทธิตาม PDPA',
                'See how to request a copy of your data or exercise your PDPA rights',
              )}
            </a>
          </p>
        </>
      }
    />
  )
}
