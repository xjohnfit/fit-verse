import LegalScreen from '@/components/legal/LegalScreen';
import { BulletList, LegalLink, LegalSection, Paragraph } from '@/components/legal/LegalText';

export default function PrivacyPolicyScreen() {
    return (
        <LegalScreen
            title="Privacy Policy"
            lastUpdated="December 28, 2026"
            noticeTitle="Your Privacy Matters"
            notice="This Privacy Policy explains how FitVerse collects, uses, and protects your personal information. We are committed to transparency and protecting your data privacy."
        >
            <LegalSection title="1. Information We Collect">
                <Paragraph strong>Account Information:</Paragraph>
                <BulletList
                    items={[
                        'Username and display name',
                        'Email address',
                        'Password (hashed)',
                        'Profile information (bio, location, gender, date of birth)',
                        'Profile photo (stored via Cloudinary)',
                    ]}
                />
                <Paragraph strong>Fitness Data:</Paragraph>
                <BulletList
                    items={[
                        'Workout logs and exercise history',
                        'Workout templates and custom exercises',
                        'Nutrition entries and daily intake logs',
                        'Custom meal categories',
                        'Nutritional goals and preferences',
                        'Posts, comments, and social interactions',
                    ]}
                />
                <Paragraph strong>Usage Information:</Paragraph>
                <BulletList
                    items={[
                        'Login activity and session data',
                        'Feature usage and interaction patterns',
                        'Device information and app version',
                    ]}
                />
            </LegalSection>

            <LegalSection title="2. How We Use Your Information">
                <Paragraph>We use your information to:</Paragraph>
                <BulletList
                    items={[
                        "Provide and maintain the Platform's functionality",
                        'Authenticate your account and manage sessions',
                        'Display your profile and fitness data',
                        'Enable social features (following, posts, notifications)',
                        'Track your nutrition and fitness progress',
                        'Improve and optimize the Platform',
                        'Communicate important updates or security notices',
                        'Prevent fraud and ensure Platform security',
                    ]}
                />
                <Paragraph strong>We do NOT:</Paragraph>
                <BulletList
                    items={[
                        'Sell your personal information to third parties',
                        'Share your data for advertising purposes',
                        'Use your fitness data for any purpose other than providing services',
                    ]}
                />
            </LegalSection>

            <LegalSection title="3. Data Storage and Security">
                <Paragraph strong>Database Storage:</Paragraph>
                <Paragraph>
                    Your data is stored in databases with appropriate security measures:
                </Paragraph>
                <BulletList
                    items={[
                        'Passwords are hashed, never stored as plain text',
                        'Secure database connections with authentication',
                        'Regular security updates and patches',
                    ]}
                />
                <Paragraph strong>Image Storage:</Paragraph>
                <Paragraph>
                    Profile photos and post images are stored using Cloudinary&apos;s secure cloud
                    storage infrastructure with appropriate access controls.
                </Paragraph>
                <Paragraph strong>Authentication:</Paragraph>
                <Paragraph>
                    We use secure tokens stored in HTTP-only cookies to keep you signed in.
                </Paragraph>
            </LegalSection>

            <LegalSection title="4. Third-Party Services">
                <Paragraph>We integrate with the following third-party services:</Paragraph>
                <Paragraph strong>FatSecret API:</Paragraph>
                <Paragraph>
                    Used to provide nutritional information for food items. Your search queries are
                    sent to FatSecret to retrieve nutritional data.
                </Paragraph>
                <LegalLink
                    label="View FatSecret's Privacy Policy"
                    url="https://www.fatsecret.com/privacy"
                />
                <Paragraph strong>Cloudinary:</Paragraph>
                <Paragraph>
                    Used for image hosting and optimization. Your uploaded images are stored on
                    Cloudinary&apos;s servers.
                </Paragraph>
                <LegalLink
                    label="View Cloudinary's Privacy Policy"
                    url="https://cloudinary.com/privacy"
                />
            </LegalSection>

            <LegalSection title="5. Your Data Rights">
                <Paragraph>You have the right to:</Paragraph>
                <BulletList
                    items={[
                        'Access: View your personal data stored on the Platform',
                        'Update: Modify your profile information and settings',
                        'Delete: Request deletion of your account and associated data',
                        'Export: Download your data in a portable format',
                        'Object: Opt-out of certain data processing activities',
                    ]}
                />
            </LegalSection>

            <LegalSection title="6. Data Retention">
                <Paragraph>
                    We retain your personal information for as long as your account is active or as
                    needed to provide Platform services.
                </Paragraph>
                <Paragraph>
                    When you delete your account, we will permanently remove your personal data
                    within 30 days, except where retention is required for legal compliance or
                    legitimate business purposes.
                </Paragraph>
            </LegalSection>

            <LegalSection title="7. Children's Privacy">
                <Paragraph>
                    The Platform is not intended for users under the age of 13. We do not knowingly
                    collect personal information from children under 13. If you believe we have
                    inadvertently collected such information, please contact us immediately.
                </Paragraph>
            </LegalSection>

            <LegalSection title="8. Changes to This Policy">
                <Paragraph>
                    We may update this Privacy Policy from time to time. We will notify you of any
                    changes by updating the &quot;Last Updated&quot; date and posting the new
                    policy.
                </Paragraph>
                <Paragraph>
                    Continued use of the Platform after changes constitutes acceptance of the
                    updated policy.
                </Paragraph>
            </LegalSection>

            <LegalSection title="9. Contact Us">
                <Paragraph>
                    If you have questions about this Privacy Policy or how we handle your data,
                    please contact us:
                </Paragraph>
                <LegalLink
                    label="Report Privacy Concern"
                    url="https://github.com/xjohnfit/fit-verse/issues"
                />
                <LegalLink label="GitHub Repository" url="https://github.com/xjohnfit/fit-verse" />
            </LegalSection>
        </LegalScreen>
    );
}
