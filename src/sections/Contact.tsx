import { Button } from "@/components/Button";
import emailjs from "@emailjs/browser";
import {
    Mail,
    Phone,
    MapPin,
    Send,
    CheckCircle,
    AlertCircle,
} from "lucide-react";
import { useState } from "react";

// const contactInfo = [
//     {
//         icon: Mail,
//         label: "Email",
//         value: "adithyarodrigo22@gmail.com",
//         href: "mailto:adithyarodrigo22@gmail.com",
//     },
//     {
//         icon: Phone,
//         label: "Phone",
//         value: "+94766251822",
//         href: "",
//     },
//     {
//         icon: MapPin,
//         label: "Location",
//         value: "Colombo, Sri Lanka",
//         href: "",
//     },
// ];

export const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{
        type: "success" | "error" | null;
        message: string;
    }>({
        type: null,
        message: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();  // stops the browser from refreshing the page
        setIsLoading(true);
        setSubmitStatus({ type: null, message: "" });

        try {
            const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
            const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
            const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

            if (!serviceId || !templateId || !publicKey) {
                throw new Error(
                    "EmailJS configuration is missing. Please check your environment variables."
                );
            }

            await emailjs.send(serviceId, templateId, {
                name: formData.name,
                email: formData.email,
                message: formData.message,
            }, publicKey);  // 4 things are passed

            setSubmitStatus({ type: "success", message: "Message sent successfully!" });
            setFormData({ name: "", email: "", message: "" });

        } catch (error) {
            console.error("Error sending email:", error);
            setSubmitStatus({ type: "error", message: "Failed to send message. Please try again later." });

        } finally {
            setIsLoading(false);
        }

    }
    return (
        <section id="contact" className="py-15 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                {/* <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" /> */}
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
                        Get In Touch
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
                        Let's build{" "}
                        <span className="font-serif italic font-normal text-white">
                            something great.
                        </span>
                    </h2>
                    <p className="text-muted-foreground animate-fade-in animation-delay-200">
                        Have a project in mind? I'd love to hear about it. Send me a message
                        and let's discuss how we can work together.
                    </p>
                </div>
                <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto" >
                    <div className="glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-300">
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div>
                                <label htmlFor="name" className="block text-base font-medium mb-3">Name</label>
                                <input
                                    id="name"
                                    type="text"
                                    required
                                    onChange={handleChange}
                                    value={formData.name}
                                    placeholder="Your Name"
                                    className="w-full px-4 py-3 bg-transparent rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                >

                                </input>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-base font-medium mb-3">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    placeholder="email@example.com"
                                    className="w-full px-4 py-3 bg-transparent rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    onChange={handleChange}
                                    value={formData.email}
                                >
                                </input>
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-base font-medium mb-3">Message</label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    placeholder="Your Message"
                                    className="w-full px-4 py-3 bg-transparent rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                                    onChange={handleChange}
                                    value={formData.message}
                                />
                            </div>
                            <Button
                                className="w-full"
                                size="lg"
                                type="submit"
                                disabled={isLoading}>
                                {isLoading ? (
                                    <>Sending...</>
                                ) : (
                                    <>
                                        Send Message
                                        <Send className="w-5 h-5" />
                                    </>
                                )}
                            </Button>

                            {submitStatus.type && (
                                <div
                                    className={`flex items-center gap-3
                     p-4 rounded-xl ${submitStatus.type === "success"
                                            ? "bg-green-500/10 border border-green-500/20 text-green-400"
                                            : "bg-red-500/10 border border-red-500/20 text-red-400"
                                        }`}
                                >
                                    {submitStatus.type === "success" ? (
                                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                                    ) : (
                                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                    )}
                                    <p className="text-sm">{submitStatus.message}</p>
                                </div>
                            )}

                        </form>
                    </div>
                    <div className="space-y-6 animate-fade-in animation-delay-400">
                        {/* Contact Information */}
                        <div className="glass rounded-3xl p-8">
                            <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                            <div className="space-y-4">

                                <a
                                    href="mailto:adithyarodrigo22@gmail.com"
                                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                        <Mail className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground">
                                            Email
                                        </div>
                                        <div className="font-medium">adithyarodrigo22@gmail.com</div>
                                    </div>
                                </a>
                                <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors group">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                        <Phone className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground">
                                            Phone
                                        </div>
                                        <div className="font-medium">+94766251822</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors group">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                        <MapPin className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <div className="text-sm text-muted-foreground">
                                            Location
                                        </div>
                                        <div className="font-medium">Colombo, Sri Lanka</div>
                                    </div>
                                </div>


                            </div>

                        </div>
                        {/* Availability Card */}
                        <div className="glass rounded-3xl p-8 border border-primary/30">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                <span className="font-medium">Currently Available</span>
                            </div>
                            <p className="text-muted-foreground text-sm">
                                I'm currently open to new opportunities and exciting projects.
                                If you need a full-time engineer,
                                let's talk!
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section >

    );
}