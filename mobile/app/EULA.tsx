import LegalScreen from '@/components/legal/LegalScreen';
import { BulletList, LegalLink, LegalSection, Paragraph } from '@/components/legal/LegalText';

export default function EulaScreen() {
    return (
        <LegalScreen
            title="End User License Agreement"
            lastUpdated="December 15, 2025"
            noticeTitle="Agreement Notice"
            notice="By downloading, accessing, or using FitVerse, you agree to be bound by this End User License Agreement. If you do not agree, you may not use the App."
        >
            <LegalSection title="1. User-Generated Content">
                <Paragraph>
                    FitVerse allows users to create, post, upload, share, or otherwise make
                    available content, including but not limited to text, images, comments, workout
                    logs, nutrition entries, or other materials (&quot;User Content&quot;).
                </Paragraph>
                <Paragraph strong>
                    You are solely responsible for any User Content you submit and for your
                    interactions with other users.
                </Paragraph>
            </LegalSection>

            <LegalSection title="2. Prohibited Content and Conduct (Zero Tolerance Policy)">
                <Paragraph strong>
                    FitVerse has zero tolerance for objectionable or abusive content or behavior.
                </Paragraph>
                <Paragraph>
                    You agree not to create, post, upload, transmit, or share any content that:
                </Paragraph>
                <BulletList
                    items={[
                        'Is abusive, harassing, threatening, or defamatory',
                        'Contains hate speech, discrimination, or violence toward individuals or groups',
                        'Is sexually explicit, pornographic, or exploits minors',
                        'Promotes illegal activity or self-harm',
                        'Is misleading, spam, or impersonates another person or entity',
                        'Violates any applicable law or regulation',
                    ]}
                />
                <Paragraph strong>
                    Any violation of this policy may result in immediate removal of content and
                    suspension or permanent termination of your account.
                </Paragraph>
            </LegalSection>

            <LegalSection title="3. Content Moderation and Enforcement">
                <Paragraph>We reserve the right, but are not obligated, to:</Paragraph>
                <BulletList
                    items={[
                        'Review, monitor, and moderate User Content',
                        'Remove any content that violates this Agreement or is deemed objectionable',
                        'Suspend or permanently ban users who engage in abusive behavior',
                    ]}
                />
                <Paragraph strong>
                    We commit to acting on valid reports of objectionable content within 24 hours,
                    including removing offending content and ejecting users who violate this
                    Agreement.
                </Paragraph>
            </LegalSection>

            <LegalSection title="4. Reporting Objectionable Content">
                <Paragraph>
                    FitVerse provides a mechanism for users to flag or report objectionable content
                    or abusive behavior.
                </Paragraph>
                <Paragraph>By submitting a report, you acknowledge that:</Paragraph>
                <BulletList
                    items={[
                        'Reports will be reviewed promptly',
                        'Appropriate action will be taken if a violation is confirmed',
                        'Abuse of the reporting system may itself result in account action',
                    ]}
                />
            </LegalSection>

            <LegalSection title="5. Blocking Users">
                <Paragraph>
                    FitVerse provides a mechanism for users to block other users. Blocking prevents
                    further interaction or communication with the blocked user within the App.
                </Paragraph>
            </LegalSection>

            <LegalSection title="6. Filtering of Content">
                <Paragraph>
                    FitVerse includes measures to filter or limit objectionable content, which may
                    include automated systems, manual review, or user controls.
                </Paragraph>
                <Paragraph>
                    While no system is perfect, we actively work to reduce exposure to harmful
                    content.
                </Paragraph>
            </LegalSection>

            <LegalSection title="7. Termination">
                <Paragraph>
                    We may suspend or terminate your access to FitVerse at any time, without notice,
                    if you violate this Agreement or engage in behavior that is harmful to other
                    users or the platform.
                </Paragraph>
            </LegalSection>

            <LegalSection title="8. Disclaimer">
                <Paragraph>
                    We are not responsible for User Content posted by users. However, we take
                    reports seriously and enforce this Agreement to maintain a safe environment.
                </Paragraph>
            </LegalSection>

            <LegalSection title="9. Changes to This Agreement">
                <Paragraph>
                    We may update this Agreement from time to time. Continued use of FitVerse
                    constitutes acceptance of any changes.
                </Paragraph>
            </LegalSection>

            <LegalSection title="10. Contact Information">
                <Paragraph>
                    If you have questions or concerns about this Agreement or wish to report
                    objectionable content, contact us at:
                </Paragraph>
                <LegalLink
                    label="contact@codewithxjohn.com"
                    url="mailto:contact@codewithxjohn.com"
                />
                <Paragraph>© 2025 FitVerse. All rights reserved.</Paragraph>
                <Paragraph>This Agreement is effective as of December 15, 2025</Paragraph>
            </LegalSection>
        </LegalScreen>
    );
}
