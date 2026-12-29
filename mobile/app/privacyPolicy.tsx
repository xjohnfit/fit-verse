import LegalScreen from '@/components/legal/LegalScreen';
import { BulletList, LegalLink, LegalSection, Paragraph } from '@/components/legal/LegalText';

export default function PrivacyPolicyScreen() {
    return (
        <LegalScreen
            title="Privacy Policy"
            lastUpdated="December 29, 2026"
            noticeTitle="The short version"
            notice="We use your information to run FitVerse. We don't sell it, we don't show ads, and we don't use analytics or advertising trackers. You can delete your account at any time."
        >
            <LegalSection title="1. About This Policy">
                <Paragraph>
                    This policy explains what personal information FitVerse (&quot;we&quot; or
                    &quot;us&quot;) collects through its website and mobile app, why we use it, who
                    receives it, and the choices you have.
                </Paragraph>
            </LegalSection>

            <LegalSection title="2. Information We Collect">
                <Paragraph strong>Account and profile</Paragraph>
                <BulletList
                    items={[
                        'Your name, username, email address and gender',
                        'Your password, stored only as a hash, so we never keep the password itself',
                        'If you add them: your photo, date of birth, height, weight and fitness goal',
                    ]}
                />
                <Paragraph strong>Fitness and nutrition</Paragraph>
                <BulletList
                    items={[
                        'Workouts, with their exercises, sets, weights, times and notes',
                        'Workout templates and folders',
                        'Food entries, custom meal categories and nutrition goals',
                    ]}
                />
                <Paragraph strong>Social activity</Paragraph>
                <BulletList
                    items={[
                        'Posts, photos, comments and likes',
                        'Messages you send and receive, with their photos and shared templates',
                        'Who you follow, who follows you and who you block',
                    ]}
                />
                <Paragraph strong>Reports and support</Paragraph>
                <BulletList
                    items={[
                        'Reports you make about other users, and reports about you',
                        'Support requests, with any contact email you give us',
                    ]}
                />
                <Paragraph strong>Technical information</Paragraph>
                <BulletList
                    items={[
                        'A notification token for your phone, if you turn on notifications',
                        'Basic connection details that every internet request includes, such as your IP address',
                    ]}
                />
                <Paragraph>
                    Some of this, such as your weight and food entries, can say something about your
                    health. Apart from your gender, which sign-up asks for, you choose whether to
                    add it.
                </Paragraph>
            </LegalSection>

            <LegalSection title="3. How We Use Your Information">
                <BulletList
                    items={[
                        'To create your account and keep you signed in',
                        'To save and show your workouts, nutrition and progress',
                        'To run the social features: profiles, posts, follows and messages',
                        'To send notifications you turned on',
                        'To answer support requests and review reports',
                        'To keep FitVerse secure, prevent abuse and fix problems',
                        'To meet our legal obligations',
                    ]}
                />
                <Paragraph strong>
                    We don&apos;t sell your personal information, use it for advertising, or share
                    it with data brokers.
                </Paragraph>
            </LegalSection>

            <LegalSection title="4. What Other People Can See">
                <Paragraph>
                    FitVerse is a social app. Other users can see your profile, which includes your
                    name, username, photo, gender, age, height, weight, goal, the date you joined,
                    and your followers and following. They can also see your posts, comments and
                    likes.
                </Paragraph>
                <Paragraph>
                    If you don&apos;t want others to see an optional detail, such as your weight,
                    don&apos;t add it to your profile.
                </Paragraph>
                <Paragraph>
                    Messages are meant for you and the person you&apos;re talking to. They
                    aren&apos;t end-to-end encrypted, so please don&apos;t send passwords or other
                    highly sensitive information.
                </Paragraph>
            </LegalSection>

            <LegalSection title="5. Who We Share It With">
                <Paragraph>
                    We share information only with the services that help us run FitVerse, and only
                    what each one needs:
                </Paragraph>
                <BulletList
                    items={[
                        'Hosting and database providers store and process the information in this policy',
                        'Cloudinary stores profile, post and message photos',
                        'FatSecret receives the food searches you make, but not your name or account',
                        'Expo, Apple and Google deliver notifications, which can include a preview of a message',
                    ]}
                />
                <LegalLink
                    label="Cloudinary's privacy policy"
                    url="https://cloudinary.com/privacy"
                />
                <LegalLink
                    label="FatSecret's privacy policy"
                    url="https://www.fatsecret.com/privacy"
                />
                <LegalLink label="Expo's privacy policy" url="https://expo.dev/privacy" />
                <Paragraph>
                    We may also share information if the law requires it, or to protect
                    someone&apos;s safety. If FitVerse changes owner, your information may move to
                    the new owner, who must follow this policy.
                </Paragraph>
                <Paragraph>
                    These services may process your information in a country other than your own.
                </Paragraph>
            </LegalSection>

            <LegalSection title="6. Cookies and Data on Your Device">
                <Paragraph>
                    We use one cookie, which keeps you signed in for up to 30 days. We don&apos;t
                    use advertising or analytics cookies.
                </Paragraph>
                <Paragraph>
                    We also keep some data on your device so FitVerse works smoothly: your profile,
                    your settings, a workout in progress and recent messages.
                </Paragraph>
            </LegalSection>

            <LegalSection title="7. How Long We Keep It">
                <Paragraph>We keep your information while you have an account.</Paragraph>
                <Paragraph>
                    When you delete your account, we remove your personal information within 30
                    days. We may keep reports, support requests and other records for longer when we
                    need them to protect people, settle a dispute or follow the law.
                </Paragraph>
                <Paragraph>
                    Workout templates you shared may stay with the people who saved a copy.
                </Paragraph>
            </LegalSection>

            <LegalSection title="8. Your Choices and Rights">
                <BulletList
                    items={[
                        'See and correct your profile in the app',
                        'Delete your account in Settings',
                        'Turn notifications and photo access on or off in your phone settings',
                        'Email us to ask for a copy of your data, a correction or its deletion',
                    ]}
                />
                <Paragraph>
                    Depending on where you live, you may have other rights, such as objecting to how
                    we use your information or complaining to your data protection authority. We may
                    ask you to confirm who you are before we act on a request.
                </Paragraph>
            </LegalSection>

            <LegalSection title="9. Security">
                <Paragraph>
                    We protect your information with measures such as encrypted connections and
                    hashed passwords. No online service can promise complete security, so please use
                    a strong password that you don&apos;t use anywhere else.
                </Paragraph>
            </LegalSection>

            <LegalSection title="10. Children's Privacy">
                <Paragraph>
                    FitVerse isn&apos;t for children under 13, and we don&apos;t knowingly collect
                    their information. If you think a child has given us personal information,
                    contact us and we&apos;ll delete it.
                </Paragraph>
            </LegalSection>

            <LegalSection title="11. Changes to This Policy">
                <Paragraph>
                    We may update this policy. When we do, we&apos;ll change the date at the top. If
                    a change is significant, we&apos;ll take reasonable steps to tell you before it
                    takes effect.
                </Paragraph>
            </LegalSection>

            <LegalSection title="12. Contact Us">
                <Paragraph>
                    For questions about your privacy, or to make a request about your data, email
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
