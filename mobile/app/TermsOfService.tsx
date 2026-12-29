import { useRouter } from 'expo-router';
import LegalScreen from '@/components/legal/LegalScreen';
import { BulletList, LegalLink, LegalSection, Paragraph } from '@/components/legal/LegalText';

export default function TermsOfServiceScreen() {
    const router = useRouter();

    return (
        <LegalScreen
            title="Terms of Service"
            lastUpdated="December 29, 2026"
            noticeTitle="The short version"
            notice="Be at least 13, treat people with respect, and only post what you have the right to share. FitVerse helps you track your fitness, but it doesn't give medical advice. The full terms below are what apply."
        >
            <LegalSection title="1. About These Terms">
                <Paragraph>
                    These Terms of Service are an agreement between you and FitVerse (&quot;we&quot;
                    or &quot;us&quot;). They cover your use of the FitVerse website and mobile app
                    (together, the &quot;Service&quot;).
                </Paragraph>
                <Paragraph>
                    By creating an account or using the Service, you agree to these terms. If you
                    don&apos;t agree, please don&apos;t use the Service.
                </Paragraph>
                <Paragraph>
                    The End User License Agreement also applies to the mobile app. Our Privacy
                    Policy explains how we handle your personal information.
                </Paragraph>
                <LegalLink label="Read the EULA" onPress={() => router.push('/EULA')} />
                <LegalLink
                    label="Read the Privacy Policy"
                    onPress={() => router.push('/privacyPolicy')}
                />
            </LegalSection>

            <LegalSection title="2. Who Can Use FitVerse">
                <Paragraph>
                    You must be at least 13 years old, or older if the law where you live sets a
                    higher age for using online services on your own. If you&apos;re under 18, a
                    parent or guardian must agree to these terms for you.
                </Paragraph>
            </LegalSection>

            <LegalSection title="3. Your Account">
                <Paragraph>You agree to:</Paragraph>
                <BulletList
                    items={[
                        'Give accurate information and keep it up to date',
                        'Keep your password private and not share your account',
                        'Tell us promptly if you think someone else has used your account',
                    ]}
                />
                <Paragraph>
                    You&apos;re responsible for what happens under your account, unless it was used
                    without your permission and through no fault of your own.
                </Paragraph>
            </LegalSection>

            <LegalSection title="4. Health and Safety">
                <Paragraph strong>
                    FitVerse is not a medical service, and nothing in it is medical advice.
                </Paragraph>
                <Paragraph>
                    Workout and nutrition information is for general use only. Talk to a doctor or
                    another qualified professional before you start a fitness program or change your
                    diet, especially if you&apos;re pregnant, injured or have a health condition.
                </Paragraph>
                <Paragraph>
                    Exercise carries a risk of injury. Stop and get medical help if you feel pain,
                    dizziness or shortness of breath. In an emergency, call your local emergency
                    number.
                </Paragraph>
                <Paragraph>
                    Nutrition values are estimates and may be wrong or out of date. Always check the
                    food&apos;s label if you have an allergy or a medical diet.
                </Paragraph>
            </LegalSection>

            <LegalSection title="5. Your Content">
                <Paragraph>
                    You own what you post, upload or send, such as posts, comments, photos, messages
                    and workout templates.
                </Paragraph>
                <Paragraph>
                    You give us permission to store, copy, resize and show that content, only as
                    needed to run the Service. This permission is worldwide, non-exclusive and free
                    of charge. It ends when the content is deleted from the Service, except for
                    copies that other people already have, such as a template you shared with them.
                </Paragraph>
                <Paragraph>Only share content that you made or have permission to use.</Paragraph>
            </LegalSection>

            <LegalSection title="6. Community Rules">
                <Paragraph strong>You agree not to:</Paragraph>
                <BulletList
                    items={[
                        'Harass, threaten, bully or impersonate anyone',
                        'Post hateful, violent, sexually explicit or illegal content',
                        'Promote self-harm, eating disorders or dangerous training',
                        "Share someone else's private information without permission",
                        'Send spam or unauthorized advertising',
                        "Collect other people's data from the Service",
                        'Break, overload or get around the security of the Service',
                    ]}
                />
                <Paragraph>
                    You can report or block another user from their profile. We may remove content
                    that breaks these rules.
                </Paragraph>
            </LegalSection>

            <LegalSection title="7. Third-Party Services">
                <Paragraph>
                    Parts of the Service depend on other companies, for example for food data, image
                    storage and notifications. We don&apos;t control them, and we aren&apos;t
                    responsible for their content or for times when they&apos;re unavailable.
                </Paragraph>
            </LegalSection>

            <LegalSection title="8. Our Intellectual Property">
                <Paragraph>
                    The FitVerse name, logo and design belong to us or our licensors. These terms
                    don&apos;t give you the right to use them.
                </Paragraph>
                <Paragraph>
                    The source code is published separately under the ISC License. Nothing in these
                    terms limits the rights that license gives you.
                </Paragraph>
                <LegalLink
                    label="View the source code"
                    url="https://github.com/xjohnfit/fit-verse"
                />
            </LegalSection>

            <LegalSection title="9. Changes to the Service">
                <Paragraph>
                    FitVerse is still in active development. We may add, change or remove features,
                    and the Service may sometimes be unavailable.
                </Paragraph>
            </LegalSection>

            <LegalSection title="10. Suspension and Termination">
                <Paragraph>
                    You can stop using the Service at any time and delete your account in Settings.
                </Paragraph>
                <Paragraph>
                    We may suspend or close your account if you seriously or repeatedly break these
                    terms, if the law requires it, or to protect other people or the Service. If you
                    think we made a mistake, contact us and we&apos;ll look at it again.
                </Paragraph>
            </LegalSection>

            <LegalSection title="11. Disclaimer of Warranties">
                <Paragraph strong>
                    THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot;, WITHOUT
                    WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, TO THE EXTENT THE LAW
                    ALLOWS.
                </Paragraph>
                <Paragraph>
                    We don&apos;t promise that the Service will be error-free or always available,
                    that its information is accurate, or that you&apos;ll reach a particular fitness
                    result.
                </Paragraph>
            </LegalSection>

            <LegalSection title="12. Limitation of Liability">
                <Paragraph>
                    To the extent the law allows, we aren&apos;t liable for indirect, incidental,
                    special, consequential or punitive damages, or for lost data, that result from
                    using the Service or being unable to use it.
                </Paragraph>
                <Paragraph>
                    Some places don&apos;t allow these limits. Nothing in these terms excludes
                    liability, or takes away consumer rights, that the law says can&apos;t be
                    excluded.
                </Paragraph>
            </LegalSection>

            <LegalSection title="13. Governing Law">
                <Paragraph>
                    The laws of the State of Connecticut, USA, apply to these terms, without regard
                    to its conflict of law rules. If you live somewhere else, you also keep any
                    consumer protections that the law where you live says can&apos;t be waived.
                </Paragraph>
            </LegalSection>

            <LegalSection title="14. Changes to These Terms">
                <Paragraph>
                    We may update these terms. When we do, we&apos;ll change the date at the top. If
                    a change is significant, we&apos;ll take reasonable steps to tell you before it
                    takes effect. If you keep using the Service after that, the new terms apply.
                </Paragraph>
            </LegalSection>

            <LegalSection title="15. Contact Us">
                <Paragraph>For questions about these terms, email us:</Paragraph>
                <LegalLink
                    label="contact@codewithxjohn.com"
                    url="mailto:contact@codewithxjohn.com"
                />
            </LegalSection>
        </LegalScreen>
    );
}
