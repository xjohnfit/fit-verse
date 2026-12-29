import { useRouter } from 'expo-router';
import LegalScreen from '@/components/legal/LegalScreen';
import { BulletList, LegalLink, LegalSection, Paragraph } from '@/components/legal/LegalText';

export default function EulaScreen() {
    const router = useRouter();

    return (
        <LegalScreen
            title="End User License Agreement"
            lastUpdated="December 29, 2026"
            noticeTitle="The short version"
            notice="This agreement lets you use the FitVerse app on your own devices. We have zero tolerance for abusive content or behavior, and you can report or block anyone."
        >
            <LegalSection title="1. About This Agreement">
                <Paragraph>
                    This End User License Agreement (&quot;Agreement&quot;) is between you and
                    FitVerse (&quot;we&quot; or &quot;us&quot;). It covers the FitVerse mobile app
                    (the &quot;App&quot;). By installing or using the App, you agree to it. If you
                    don&apos;t agree, please don&apos;t use the App.
                </Paragraph>
                <Paragraph>
                    Our Terms of Service also apply to your account and everything you do on
                    FitVerse.
                </Paragraph>
                <LegalLink
                    label="Read the Terms of Service"
                    onPress={() => router.push('/TermsOfService')}
                />
            </LegalSection>

            <LegalSection title="2. Your License">
                <Paragraph>
                    We give you a personal, non-exclusive, non-transferable license to use the App
                    on devices you own or control, for non-commercial use. You can end it at any
                    time by deleting the App.
                </Paragraph>
                <Paragraph>You may not:</Paragraph>
                <BulletList
                    items={[
                        'Sell, rent or sublicense the App',
                        'Use the App to break the law or harm others',
                        'Interfere with the App or get around its security',
                    ]}
                />
                <Paragraph>
                    The source code is published separately under the ISC License. Nothing in this
                    Agreement limits the rights that license gives you.
                </Paragraph>
            </LegalSection>

            <LegalSection title="3. User Content">
                <Paragraph>
                    The App lets you share posts, photos, comments, messages and workout templates
                    (&quot;User Content&quot;).
                </Paragraph>
                <Paragraph strong>
                    You are responsible for the User Content you share and for how you treat other
                    users.
                </Paragraph>
            </LegalSection>

            <LegalSection title="4. Zero Tolerance for Abuse">
                <Paragraph strong>
                    We have zero tolerance for objectionable content and abusive users.
                </Paragraph>
                <Paragraph>You may not share content that:</Paragraph>
                <BulletList
                    items={[
                        'Is abusive, harassing, threatening or defamatory',
                        'Contains hate speech, or encourages discrimination or violence',
                        'Is sexually explicit, or exploits or endangers minors',
                        'Promotes illegal activity, self-harm or eating disorders',
                        'Is spam, misleading, or impersonates someone else',
                        "Breaks the law or someone else's rights",
                    ]}
                />
                <Paragraph>
                    If you break these rules, we may remove the content and suspend or permanently
                    close your account.
                </Paragraph>
            </LegalSection>

            <LegalSection title="5. Reporting and Blocking">
                <Paragraph>
                    You can report a user for abusive behavior or objectionable content from inside
                    the App. We review reports within 24 hours, remove content that breaks this
                    Agreement, and remove the users responsible.
                </Paragraph>
                <Paragraph>
                    You can also block another user. Blocking hides your posts from each other and
                    stops new messages between you.
                </Paragraph>
                <Paragraph>
                    We may review User Content at any time, but we don&apos;t check everything
                    before it appears, so you may see something objectionable before we remove it.
                    Please report it. Reports that are knowingly false also break this Agreement.
                </Paragraph>
            </LegalSection>

            <LegalSection title="6. Health Information">
                <Paragraph>
                    The App provides general fitness and nutrition information, not medical advice.
                    Talk to a qualified professional before you start a fitness program or change
                    your diet.
                </Paragraph>
            </LegalSection>

            <LegalSection title="7. Termination">
                <Paragraph>
                    This license ends if you seriously or repeatedly break this Agreement. If that
                    happens, you must stop using the App and delete it from your devices.
                </Paragraph>
            </LegalSection>

            <LegalSection title="8. Disclaimer and Liability">
                <Paragraph strong>
                    THE APP IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot;, WITHOUT
                    WARRANTIES OF ANY KIND, TO THE EXTENT THE LAW ALLOWS.
                </Paragraph>
                <Paragraph>
                    To the extent the law allows, we aren&apos;t liable for indirect, incidental,
                    special, consequential or punitive damages that result from using the App.
                    Nothing in this Agreement takes away rights that the law says can&apos;t be
                    excluded.
                </Paragraph>
            </LegalSection>

            <LegalSection title="9. If You Got the App from Apple">
                <Paragraph>
                    These points apply when you use the App on an Apple device. In this section,
                    &quot;Apple&quot; means Apple Inc. and its subsidiaries.
                </Paragraph>
                <BulletList
                    items={[
                        'This Agreement is between you and us, not Apple. We, not Apple, are responsible for the App and its content.',
                        'You may use the App only on Apple devices you own or control, and as the App Store usage rules allow. Family Sharing and similar features may let others use it too.',
                        'Apple has no duty to provide maintenance or support for the App.',
                        'If the App fails to meet a warranty that applies, you may tell Apple, and Apple will refund the price you paid for it, if any. Apple has no other warranty duty for the App, as far as the law allows.',
                        'We, not Apple, handle claims about the App, including product liability, legal compliance, consumer protection and privacy claims.',
                        "We, not Apple, handle any claim that the App infringes someone's intellectual property.",
                        'You confirm that you are not in a country under a U.S. government embargo, or on a U.S. government list of prohibited or restricted parties.',
                        'You must follow the terms of other services you use with the App, such as your mobile data plan.',
                        'Apple is a third-party beneficiary of this Agreement. Once you accept it, Apple has the right to enforce it against you.',
                    ]}
                />
            </LegalSection>

            <LegalSection title="10. Governing Law">
                <Paragraph>
                    The laws of the State of Connecticut, USA, apply to this Agreement, without
                    regard to its conflict of law rules. If you live somewhere else, you also keep
                    any consumer protections that the law where you live says can&apos;t be waived.
                </Paragraph>
            </LegalSection>

            <LegalSection title="11. Changes to This Agreement">
                <Paragraph>
                    We may update this Agreement. When we do, we&apos;ll change the date at the top.
                    If a change is significant, we&apos;ll take reasonable steps to tell you before
                    it takes effect. If you keep using the App after that, the new version applies.
                </Paragraph>
            </LegalSection>

            <LegalSection title="12. Contact Us">
                <Paragraph>
                    For questions about this Agreement, or to report objectionable content, email
                    us:
                </Paragraph>
                <LegalLink
                    label="contact@codewithxjohn.com"
                    url="mailto:contact@codewithxjohn.com"
                />
            </LegalSection>
        </LegalScreen>
    );
}
