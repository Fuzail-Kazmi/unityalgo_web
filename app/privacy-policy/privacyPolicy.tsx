import Link from "next/link";

const PrivacyPolicyPage = () => {
    return (
        <div className="container mx-auto max-w-6xl px-2 md:px-4 py-26 space-y-6 md:space-y-8">
            <div className="space-y-4 py-2">
                <h1 className="text-4xl font-semibold">Privacy Policy</h1>
                <p className="text-privacy-foreground">
                    At UnityAlgo, we respect your privacy and are committed to protecting your personal information.
                    This Privacy Policy explains what data we collect, how we use it, and the rights you have regarding
                    your personal information. Our goal is to provide full transparency and a safe, secure experience
                    when using our services.
                </p>
            </div>

            {/* Information Collection */}
            <div className="space-y-4 py-2">
                <h2 className="text-2xl font-semibold">Information We Collect</h2>

                <h3 className="text-xl font-semibold">Personal Information</h3>
                <p className="text-privacy-foreground">
                    We may collect certain personal details when you interact with our website or submit information
                    through forms. This includes, but is not limited to:
                </p>

                <ul className="px-4 text-privacy-foreground space-y-4">
                    <li className="list-disc">Full name</li>
                    <li className="list-disc">Email address</li>
                    <li className="list-disc">Phone number</li>
                    <li className="list-disc">Company name</li>
                    <li className="list-disc">Address, City, State, ZIP/Postal Code</li>
                </ul>
            </div>

            {/* Usage Data */}
            <div className="space-y-4 py-2">
                <h3 className="text-xl font-semibold">Usage Data</h3>
                <p className="text-privacy-foreground space-y-4 py-2">
                    <div>We automatically collect Usage Data when you browse or interact with our website.</div>
                    <div>
                        This may include your IP address, browser type, browser version, the pages you visit, time spent
                        on pages, device identifiers, and other diagnostic data helping us analyze and improve our
                        website.
                    </div>
                    <div>
                        If you access our website using a mobile device, we may also collect information such as device
                        type, mobile OS, browser type, device ID, and IP address.
                    </div>
                    <div>
                        We may also collect technical information sent by your browser when you visit our site or access
                        it through a mobile device.
                    </div>
                </p>
            </div>

            {/* Retention */}
            <div className="space-y-4 py-2">
                <h2 className="text-2xl font-semibold">Retention of Your Data</h2>
                <p className="text-privacy-foreground space-y-4 py-2">
                    <div>
                        We retain your Personal Data only for as long as necessary to fulfill the purposes outlined in
                        this Privacy Policy. This includes meeting legal obligations, resolving disputes, and enforcing
                        our agreements.
                    </div>
                    <div>
                        Usage Data is typically retained for a shorter duration unless needed to improve website
                        performance, strengthen security, or comply with legal requirements.
                    </div>
                </p>
            </div>

            {/* Data Transfer */}
            <div className="space-y-4 py-2">
                <h3 className="text-xl font-semibold">Transfer of Your Personal Data</h3>
                <p className="text-privacy-foreground space-y-4 py-2">
                    <div>
                        Your data may be processed on servers located outside your region or country, where data
                        protection laws may differ. By using our website, you consent to this transfer.
                    </div>
                    <div>
                        We take necessary precautions to ensure your data is handled securely and in accordance with
                        this Privacy Policy.
                    </div>
                    <div>
                        We do not transfer Personal Data to any organization without verifying that adequate security
                        measures are in place.
                    </div>
                </p>
            </div>

            {/* Disclosure */}
            <div className="space-y-4 py-2">
                <h2 className="text-2xl font-semibold">Disclosure of Your Personal Data</h2>

                <h3 className="text-xl font-semibold">Business Transactions</h3>
                <p className="text-privacy-foreground">
                    In the event of a merger, acquisition, or sale of assets, your Personal Data may be transferred.
                    You will be notified before your data becomes subject to a different privacy policy.
                </p>

                <h3 className="text-xl font-semibold">Legal Requirements</h3>
                <p className="text-privacy-foreground">
                    We may disclose your information when required to do so to:
                </p>

                <ul className="px-4 text-privacy-foreground space-y-4">
                    <li className="list-disc">Comply with legal obligations</li>
                    <li className="list-disc">Protect the rights or property of UnityAlgo</li>
                    <li className="list-disc">Investigate potential misuse of our services</li>
                    <li className="list-disc">Ensure the safety of our users or the public</li>
                    <li className="list-disc">Defend against legal liabilities</li>
                </ul>
            </div>

            {/* Cookies */}
            <div className="space-y-4 py-2">
                <h2 className="text-2xl font-semibold">Cookies & Tracking Technologies</h2>
                <p className="text-privacy-foreground">
                    We use cookies and similar technologies to enhance user experience, remember preferences, analyze
                    website performance, and deliver a more personalized browsing experience. You may disable cookies in
                    your browser, but some features may not function properly.
                </p>
            </div>

            {/* Links */}
            <div className="space-y-4 py-2">
                <h2 className="text-2xl font-semibold">Links to Other Websites</h2>
                <p className="text-privacy-foreground">
                    Our website may contain links to external websites. UnityAlgo is not responsible for the content or
                    privacy practices of third-party websites. We strongly encourage reviewing their privacy policies
                    before interacting with them.
                </p>
            </div>

            {/* Security */}
            <div className="space-y-4 py-2">
                <h2 className="text-2xl font-semibold">Security of Your Personal Data</h2>
                <p className="text-privacy-foreground">
                    We use industry-standard security measures to protect your data. However, no online transmission is
                    completely secure. While we strive to protect your information, we cannot guarantee absolute
                    security.
                </p>
            </div>

            {/* Children's Privacy */}
            <div className="space-y-4 py-2">
                <h2 className="text-2xl font-semibold">Children’s Privacy</h2>
                <p className="text-privacy-foreground">
                    Our services are not intended for individuals under the age of 13, and we do not knowingly collect
                    information from children. If you believe a child has provided us with personal data, please contact
                    us immediately.
                </p>
            </div>

            {/* Contact */}
            <div className="space-y-4 py-2">
                <h2 className="text-2xl font-semibold">Contact Us</h2>
                <p className="text-privacy-foreground">
                    If you have any questions or concerns about this Privacy Policy, feel free to contact us:
                </p>
                <ul className="px-4 text-privacy-foreground space-y-4">
                    <li className="list-disc">
                        <strong>Email:</strong> info@unityalgo.com
                    </li>
                    <li className="list-disc">
                        <strong>Website:</strong> <Link href='https://unityalgo.com/'>unityalgo.com</Link> 
                    </li>
                    {/* <li className="list-disc">
                        <strong>Address:</strong> 830 Stewart Drive, Suite #212, Sunnyvale, CA, USA, 94085
                    </li> */}
                </ul>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
