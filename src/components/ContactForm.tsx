import { useRef, useState } from "react";
import type React from "react";
import emailjs from "@emailjs/browser";
import Modal from "./ui/Modal";

function ContactForm() {
    const formRef = useRef<HTMLFormElement>(null);
    const [isSending, setIsSending] = useState(false);
    const [modal, setModal] = useState({
        isOpen: false,
        type: "success" as "success" | "error" | "info",
        title: "",
        message: "",
    });

    const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!formRef.current || isSending) return;

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setModal({
                isOpen: true,
                type: "error",
                title: "Configuration Error",
                message: "Contact form is not configured properly. Please reach out via email instead.",
            });
            return;
        }

        setIsSending(true);
        try {
            await emailjs.sendForm(serviceId, templateId, formRef.current, {
                publicKey,
            });
            setModal({
                isOpen: true,
                type: "success",
                title: "Message Sent",
                message: "Your message has been sent successfully. I'll get back to you as soon as possible.",
            });
            formRef.current.reset();
        } catch (error) {
            console.error("Failed to send message:", error);

            const status =
                typeof error === "object" && error !== null && "status" in error
                    ? Number((error as { status: unknown }).status)
                    : null;

            setModal({
                isOpen: true,
                type: "error",
                title: "Message Failed",
                message: status
                    ? `There was an error sending your message (error ${status}). Please try again later.`
                    : "There was an error sending your message. Please try again later.",
            });
        } finally {
            setIsSending(false);
        }
    };
    return (
        <>
            <form
                ref={formRef}
                onSubmit={sendEmail} className="flex flex-col justify-center border space-y-8 border-neon-green px-6 py-8 bg-black/20 shadow-[0_0_10px_rgba(0,255,65,0.2)] lg:h-full">

                <p className="text-neon-green font-mono text-sm">{">_ contact_form.sh"}</p>


                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-light text-gray-300">
                        <span className="text-neon-green font-semibold">$</span> name
                    </label>
                    <input id="name" name="name" type="text" placeholder="Enter your name" required className="input-style p-3 w-full bg-black/40 border border-neon-green/50 text-white outline-none focus:border-neon-green focus:shadow-[0_0_10px_rgba(0,255,65,0.5)] transition-all" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-light text-gray-300">
                        <span className="text-neon-green font-semibold">$</span> email
                    </label>
                    <input id="email" name="email" type="email" placeholder="your@email.com" required className="input-style p-3 w-full bg-black/40 border border-neon-green/50 text-white outline-none focus:border-neon-green focus:shadow-[0_0_10px_rgba(0,255,65,0.5)] transition-all" />
                </div>


                <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-sm font-light text-gray-300">
                        <span className="text-neon-green font-semibold">$</span> message
                    </label>
                    <textarea id="message" name="message" placeholder="Enter your message..." required className="input-style p-3 w-full min-h-32 border border-neon-green/50 bg-black/40 text-white outline-none focus:border-neon-green focus:shadow-[0_0_10px_rgba(0,255,65,0.5)] transition-all"></textarea>
                </div>


                <button
                    type="submit"
                    disabled={isSending}
                    className="w-full p-4 text-neon-green border-2 border-neon-green shadow-[0_0_10px_rgba(0,255,65,0.4)] hover:cursor-pointer hover:shadow-[0_0_20px_rgba(0,255,65,0.7)] hover:text-black hover:bg-neon-green disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-neon-green font-bold transition-all duration-300 uppercase tracking-widest text-xs"
                >
                    {isSending ? "./sending..." : "./send_message.sh"}
                </button>
            </form>
            <Modal
                isOpen={modal.isOpen}
                type={modal.type}
                title={modal.title}
                message={modal.message}
                onClose={() => setModal((prev) => ({ ...prev, isOpen: false }))}
            />
        </>
    )
}


export default ContactForm;