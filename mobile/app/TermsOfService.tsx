import { useRouter } from 'expo-router';
import LegalScreen from '@/components/legal/LegalScreen';
import { BulletList, LegalLink, LegalSection, Paragraph } from '@/components/legal/LegalText';

export default function TermsOfServiceScreen() {
    const router = useRouter();

    return (
        <LegalScreen
            title="Terms of Service"
            lastUpdated="December 28, 2026"
            noticeTitle="Important Notice"
            notice='FitVerse is currently in active development. By using this platform, you acknowledge that features may change and the service is provided "as is" for educational and demonstration purposes.'
        >
            <LegalSection title="1. Acceptance of Terms">
                <Paragraph>
                    By accessing and using FitVerse (&quot;the Platform&quot;), you accept and agree
                    to be bound by these Terms of Service. If you do not agree to these terms,
                    please do not use the Platform.
                </Paragraph>
                <Paragraph>
                    This Platform is a demonstration project for educational purposes and portfolio
                    showcase.
                </Paragraph>
            </LegalSection>

            <LegalSection title="2. User Accounts">
                <Paragraph>
                    To access certain features of the Platform, you must create an account. You
                    agree to:
                </Paragraph>
                <BulletList
                    items={[
                        'Provide accurate and complete registration information',
                        'Maintain the security of your password and account',
                        'Accept responsibility for all activities under your account',
                        'Notify us immediately of any unauthorized access',
                    ]}
                />
            </LegalSection>

            <LegalSection title="3. User Content and Conduct">
                <Paragraph>
                    You retain ownership of content you post on the Platform. By posting content,
                    you grant us a non-exclusive license to use, display, and distribute your
                    content within the Platform.
                </Paragraph>
                <Paragraph strong>You agree NOT to:</Paragraph>
                <BulletList
                    items={[
                        'Post harmful, offensive, or inappropriate content',
                        'Impersonate others or misrepresent your identity',
                        'Engage in spam or unauthorized advertising',
                        'Violate any applicable laws or regulations',
                        "Attempt to compromise the Platform's security",
                        'Harvest or collect user data without permission',
                    ]}
                />
            </LegalSection>

            <LegalSection title="4. Fitness and Health Disclaimer">
                <Paragraph strong>Important Health Notice</Paragraph>
                <Paragraph>
                    The Platform provides fitness tracking and nutritional information for
                    educational purposes only. This information is NOT medical advice and should not
                    replace professional medical consultation.
                </Paragraph>
                <Paragraph>
                    Before starting any fitness program or making dietary changes, consult with
                    qualified healthcare professionals. We are not responsible for any health issues
                    that may arise from using the Platform.
                </Paragraph>
            </LegalSection>

            <LegalSection title="5. Third-Party Services">
                <Paragraph>The Platform integrates with third-party services including:</Paragraph>
                <BulletList
                    items={[
                        'FatSecret API for nutritional data',
                        'Cloudinary for image storage and management',
                    ]}
                />
                <Paragraph>
                    Your use of these services is subject to their respective terms and conditions.
                    We are not responsible for third-party service availability or accuracy.
                </Paragraph>
            </LegalSection>

            <LegalSection title="6. Intellectual Property">
                <Paragraph>
                    This Platform is an open-source project licensed under the ISC License. The
                    source code is available on GitHub.
                </Paragraph>
                <Paragraph>
                    All original content, features, and functionality are owned by the project
                    maintainers. Third-party libraries and services are subject to their respective
                    licenses.
                </Paragraph>
                <LegalLink label="View on GitHub" url="https://github.com/xjohnfit/fit-verse" />
            </LegalSection>

            <LegalSection title="7. Limitation of Liability">
                <Paragraph strong>
                    THE PLATFORM IS PROVIDED &quot;AS IS&quot; WITHOUT WARRANTIES OF ANY KIND.
                </Paragraph>
                <Paragraph>
                    To the maximum extent permitted by law, we shall not be liable for any indirect,
                    incidental, special, consequential, or punitive damages resulting from your use
                    or inability to use the Platform.
                </Paragraph>
                <Paragraph>
                    This includes, but is not limited to, data loss, service interruptions, or any
                    health-related issues arising from platform usage.
                </Paragraph>
            </LegalSection>

            <LegalSection title="8. Service Modifications and Termination">
                <Paragraph>We reserve the right to:</Paragraph>
                <BulletList
                    items={[
                        'Modify or discontinue the Platform at any time',
                        'Suspend or terminate accounts that violate these terms',
                        'Update features and functionality without notice',
                        'Change these Terms of Service with reasonable notice',
                    ]}
                />
            </LegalSection>

            <LegalSection title="9. Data and Privacy">
                <Paragraph>
                    Your use of the Platform is also governed by our Privacy Policy, which describes
                    how we collect, use, and protect your information.
                </Paragraph>
                <LegalLink
                    label="View Privacy Policy"
                    onPress={() => router.push('/privacyPolicy')}
                />
            </LegalSection>

            <LegalSection title="10. Contact Information">
                <Paragraph>
                    For questions about these Terms of Service, please contact us through:
                </Paragraph>
                <LegalLink
                    label="Report an Issue"
                    url="https://github.com/xjohnfit/fit-verse/issues"
                />
                <LegalLink label="GitHub Repository" url="https://github.com/xjohnfit/fit-verse" />
            </LegalSection>
        </LegalScreen>
    );
}
