
import { useState } from "react";
import { Link } from "react-router-dom";
import {
    BriefcaseBusiness,
    Globe,
    CodeXml,
    Camera,
    Users,
    Mail,
    ArrowRight,
    ChevronRight,
} from "lucide-react";

function Footer() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const currentYear = new Date().getFullYear();

    // Footer navigation groups
    const footerLinks = [
        {
            title: "Quick Links",
            links: [
                { name: "Home", path: "/" },
                { name: "Find Jobs", path: "/jobs" },
                { name: "Companies", path: "/companies" },
                { name: "About Us", path: "/about", upcoming: true },
            ],
        },
        {
            title: "Job Seekers",
            links: [
                { name: "Browse Jobs", path: "/jobs" },
                {
                    name: "Create Account",
                    path: "/register?role=jobseeker",
                },
                { name: "Saved Jobs", path: "/saved-jobs" },
                { name: "My Applications", upcoming: true },
            ],
        },
        {
            title: "Employers",
            links: [
                {
                    name: "Post a Job",
                    path: "/register?role=employer",
                },
                {
                    name: "Employer Registration",
                    path: "/register?role=employer",
                },
                { name: "Employer Dashboard", upcoming: true },
            ],
        },
    ];

    const socialLinks = [
        { name: "LinkedIn", icon: Globe },
        { name: "GitHub", icon: CodeXml },
        { name: "Instagram", icon: Camera },
        { name: "Facebook", icon: Users },
    ];

    // Newsletter demonstration
    const handleSubscribe = (event) => {
        event.preventDefault();

        if (!email.trim()) {
            setMessage("Please enter your email address.");
            return;
        }

        setMessage(
            "Email validated! Newsletter service is coming soon."
        );

        setEmail("");
    };

    return (
        <footer className="bg-slate-900 text-slate-300">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Main Footer */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-12 md:py-16">

                    {/* Brand Information */}
                    <div>

                        <Link
                            to="/"
                            className="inline-flex items-center gap-3"
                        >

                            <div className="w-11 h-11 flex items-center justify-center bg-blue-600 text-white rounded-xl">

                                <BriefcaseBusiness size={25} />

                            </div>

                            <span className="text-2xl font-bold text-white">
                                Job
                                <span className="text-blue-400">
                                    Portal
                                </span>
                            </span>

                        </Link>

                        <p className="mt-5 text-sm text-slate-400 leading-relaxed">

                            Connecting talented professionals with
                            meaningful career opportunities. Discover
                            your potential and take the next step
                            in your professional journey.

                        </p>

                        {/* Social Media Placeholders */}
                        <div className="flex flex-wrap items-center gap-3 mt-6">

                            {socialLinks.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <span
                                        key={social.name}
                                        title={`${social.name} - Coming soon`}
                                        aria-label={`${social.name} coming soon`}
                                        className="w-10 h-10 flex items-center justify-center bg-slate-800 text-slate-400 rounded-lg hover:bg-blue-600 hover:text-white transition-colors duration-300"
                                    >

                                        <Icon size={19} />

                                    </span>
                                );
                            })}

                        </div>

                    </div>

                    {/* Navigation Columns */}
                    {footerLinks.map((group) => (
                        <div key={group.title}>

                            <h3 className="text-lg font-semibold text-white mb-5">
                                {group.title}
                            </h3>

                            <ul className="space-y-3">

                                {group.links.map((link) => (
                                    <li key={link.name}>

                                        {link.upcoming ? (
                                            <span className="flex items-center gap-2 text-sm text-slate-500">

                                                <ChevronRight size={15} />

                                                {link.name}

                                                <span className="text-[10px]">
                                                    Soon
                                                </span>

                                            </span>
                                        ) : (
                                            <Link
                                                to={link.path}
                                                className="group inline-flex items-center gap-2 text-sm text-slate-400 hover:text-blue-400 transition-colors"
                                            >

                                                <ChevronRight
                                                    size={15}
                                                    className="group-hover:translate-x-1 transition-transform"
                                                />

                                                {link.name}

                                            </Link>
                                        )}

                                    </li>
                                ))}

                            </ul>

                        </div>
                    ))}

                </div>

                {/* Newsletter Section */}
                <div className="border-y border-slate-800 py-8">

                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6">

                        <div className="flex items-start gap-4">

                            <div className="w-12 h-12 shrink-0 flex items-center justify-center bg-blue-600/15 text-blue-400 rounded-xl">

                                <Mail size={24} />

                            </div>

                            <div>

                                <h3 className="text-xl font-bold text-white">
                                    Stay Updated
                                </h3>

                                <p className="mt-2 text-sm text-slate-400">
                                    Subscribe to receive career updates
                                    and job opportunities when our
                                    newsletter launches.
                                </p>

                            </div>

                        </div>

                        {/* Newsletter Form */}
                        <div>

                            <form
                                onSubmit={handleSubscribe}
                                className="flex flex-col sm:flex-row gap-3"
                            >

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(event) => {
                                        setEmail(event.target.value);
                                        setMessage("");
                                    }}
                                    placeholder="Enter your email address"
                                    aria-label="Newsletter email address"
                                    required
                                    className="flex-1 min-w-0 px-4 py-3.5 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                                />

                                <button
                                    type="submit"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 cursor-pointer transition-colors"
                                >

                                    Subscribe

                                    <ArrowRight size={18} />

                                </button>

                            </form>

                            {message && (
                                <p
                                    role="status"
                                    className="mt-3 text-sm text-blue-300"
                                >
                                    {message}
                                </p>
                            )}

                        </div>

                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6">

                    <p className="text-sm text-slate-400 text-center">

                        &copy; {currentYear} JobPortal.
                        All rights reserved.

                    </p>

                    <div className="flex flex-wrap justify-center items-center gap-5 text-sm text-slate-500">

                        <span title="Coming soon">
                            Privacy Policy
                        </span>

                        <span title="Coming soon">
                            Terms of Service
                        </span>

                        <span title="Coming soon">
                            Contact Us
                        </span>

                    </div>

                </div>

            </div>

        </footer>
    );
}

export default Footer;
