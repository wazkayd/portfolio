import Link from "next/link";
import { ArrowRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Text";
import { publicContact } from "@/data/portfolio";
import { createPageMetadata } from "@/lib/seo";
import styles from "./page.module.css";

const emailHref = `mailto:${publicContact.email}`;

export const metadata = createPageMetadata("Contact", "Email Wasiu Hassan to discuss a product challenge, an engineering opportunity, or a collaboration. WhatsApp, GitHub, and LinkedIn are also available.", "/contact");

export default function ContactPage() {
  return <>
    <Section className={styles.hero} aria-labelledby="contact-title">
      <Container>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav>
        <div className={styles.heroContent}>
          <div>
            <Eyebrow>Contact</Eyebrow>
            <h1 id="contact-title">Let’s talk about what you’re building<span>.</span></h1>
            <p className={styles.lede}>Whether you’re shaping an idea, improving a product, or exploring an engineering opportunity, start with the problem and the people it needs to serve.</p>
          </div>
          <aside className={styles.invitation}><MessageCircle aria-hidden="true" /><p>A useful first conversation can begin with what you’re working on, what feels difficult, and what you hope to make possible.</p></aside>
        </div>
      </Container>
    </Section>

    <Section className={styles.contactSection} aria-labelledby="contact-path-title">
      <Container>
        <div className={styles.contactIntro}>
          <Eyebrow>Start a conversation</Eyebrow>
          <h2 id="contact-path-title">Email is the best way to reach me.</h2>
          <p>Send a short note about the work, the constraint, and the outcome you want. I read every message that arrives at this address.</p>
          <LinkButton href={emailHref} aria-label={`Send an email to Wasiu Hassan at ${publicContact.email}`}>
            <Mail size={17} aria-hidden="true" /> Send me an email <ArrowRight size={16} aria-hidden="true" />
          </LinkButton>
          <p className={styles.emailAddress}><a href={emailHref}>{publicContact.email}</a></p>
        </div>

        <ul className={styles.channels}>
          <li className={styles.channel}>
            <p className={styles.channelLabel}>Primary</p>
            <h3>Email</h3>
            <p>Use email for opportunities, product conversations, and anything that needs a considered reply.</p>
            <a className={styles.channelLink} href={emailHref} aria-label={`Send an email to ${publicContact.email}`}>
              <Mail size={16} aria-hidden="true" /> {publicContact.email} <ArrowRight size={15} aria-hidden="true" />
            </a>
          </li>
          <li className={styles.channel}>
            <p className={styles.channelLabel}>Chat</p>
            <h3>WhatsApp</h3>
            <p>If a quicker conversation is useful, start a WhatsApp chat. The message opens with a short introduction from this portfolio.</p>
            <a className={styles.channelLink} href={publicContact.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Wasiu Hassan on WhatsApp (opens in a new tab)">
              <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp <ArrowRight size={15} aria-hidden="true" />
            </a>
          </li>
          <li className={styles.channel}>
            <p className={styles.channelLabel}>Technical profile</p>
            <h3>GitHub</h3>
            <p>Review public repositories, including CommerceHub and other implementation work.</p>
            <a className={styles.channelLink} href={publicContact.github} target="_blank" rel="noopener noreferrer" aria-label="Visit Wasiu Hassan’s GitHub profile (opens in a new tab)">
              <Github size={16} aria-hidden="true" /> Visit GitHub profile <ArrowRight size={15} aria-hidden="true" />
            </a>
          </li>
          <li className={styles.channel}>
            <p className={styles.channelLabel}>Professional profile</p>
            <h3>LinkedIn</h3>
            <p>Review professional experience and start a hiring or collaboration conversation from a public profile.</p>
            <a className={styles.channelLink} href={publicContact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Visit Wasiu Hassan’s LinkedIn profile (opens in a new tab)">
              <Linkedin size={16} aria-hidden="true" /> View LinkedIn profile <ArrowRight size={15} aria-hidden="true" />
            </a>
          </li>
        </ul>

        <aside className={styles.note}>
          <h3>About this page</h3>
          <p>This page does not include a contact form. A form without a receiving endpoint could imply that a message was sent.</p>
          <p>Email remains the primary contact method. WhatsApp, GitHub, and LinkedIn are additional public channels.</p>
        </aside>
      </Container>
    </Section>

    <Section className={styles.nextStep} aria-labelledby="next-step-title">
      <Container className={styles.nextStepInner}>
        <div><Eyebrow>Explore before reaching out</Eyebrow><h2 id="next-step-title">Learn more about the work and ways to engage.</h2></div>
        <div className={styles.links}><Link href="/projects">Projects <ArrowRight size={16} aria-hidden="true" /></Link><Link href="/services">Services <ArrowRight size={16} aria-hidden="true" /></Link><Link href="/about">About <ArrowRight size={16} aria-hidden="true" /></Link></div>
      </Container>
    </Section>
  </>;
}
