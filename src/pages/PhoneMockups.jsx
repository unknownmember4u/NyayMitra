import React from 'react';
import {
    ArrowLeft,
    ArrowRight,
    BadgeCheck,
    Bell,
    CalendarDays,
    Check,
    ChevronRight,
    Clock3,
    FileText,
    Filter,
    MapPin,
    MessageCircle,
    Paperclip,
    Phone,
    Plus,
    Scale,
    ShieldCheck,
    Sparkles,
    Star,
    Upload,
    UserRound
} from 'lucide-react';
import readmeCover from '../assets/nyaymitra-readme-cover.png';
import './PhoneMockups.css';

const README_ART = readmeCover;

const PhoneFrame = ({ number, title, children }) => (
    <article className="mockup-column">
        <div className="mockup-caption">
            <span className="mockup-number">{number}</span>
            <div>
                <h2>{title}</h2>
                <p>NyayMitra mobile concept</p>
            </div>
        </div>
        <div className="phone-frame">
            <div className="phone-screen">
                <div className="phone-status">
                    <span>9:41</span>
                    <span className="phone-status-icons">●●● ▰</span>
                </div>
                <div className="phone-notch" />
                {children}
            </div>
        </div>
    </article>
);

const PhoneNavigation = ({ active }) => (
    <nav className="phone-navigation" aria-label="Phone app navigation">
        <div className={active === 'home' ? 'is-active' : ''}>
            <Scale size={17} />
            <span>Home</span>
        </div>
        <div className={active === 'cases' ? 'is-active' : ''}>
            <FileText size={17} />
            <span>Cases</span>
        </div>
        <div className={active === 'lawyers' ? 'is-active' : ''}>
            <UserRound size={17} />
            <span>Lawyers</span>
        </div>
        <div>
            <UserRound size={17} />
            <span>Profile</span>
        </div>
    </nav>
);

const NewCaseScreen = () => (
    <PhoneFrame number="01" title="File a new case">
        <div className="screen-scroll">
            <header className="screen-header">
                <button className="round-icon" aria-label="Go back"><ArrowLeft size={18} /></button>
                <div>
                    <span className="screen-eyebrow">NYAYMITRA</span>
                    <h3>New case</h3>
                </div>
                <button className="round-icon" aria-label="Notifications"><Bell size={17} /></button>
            </header>

            <section className="case-cover">
                <img src={README_ART} alt="" />
                <div className="case-cover-shade" />
                <div className="case-cover-copy">
                    <span>Your voice matters</span>
                    <strong>Let's find a way forward.</strong>
                </div>
            </section>

            <section className="phone-form">
                <div className="form-heading">
                    <div>
                        <span className="screen-eyebrow">STEP 1 OF 2</span>
                        <h4>What do you need help with?</h4>
                    </div>
                    <span className="step-count">1/2</span>
                </div>
                <p className="phone-muted">Choose the closest case type.</p>
                <div className="category-pills">
                    <span className="selected"><Scale size={14} /> Civil</span>
                    <span>Family</span>
                    <span>Consumer</span>
                    <span>Criminal</span>
                </div>
                <label className="phone-label" htmlFor="case-title">Case title</label>
                <div className="phone-input">e.g. Property boundary dispute</div>
                <label className="phone-label" htmlFor="case-story">Tell us what happened</label>
                <div className="phone-textarea">
                    Add a few details in your own words. You can write in English, Hindi or Marathi.
                    <span>0 / 500</span>
                </div>
                <button className="voice-helper"><Sparkles size={15} /> Help me write this</button>
                <div className="upload-row">
                    <div className="upload-icon"><Upload size={17} /></div>
                    <div><strong>Add supporting documents</strong><small>PDF, JPG or PNG · up to 10 MB</small></div>
                    <Plus size={18} />
                </div>
                <button className="phone-primary">Continue <ArrowRight size={16} /></button>
                <p className="privacy-note"><ShieldCheck size={13} /> Your information stays private and secure.</p>
            </section>
            <PhoneNavigation active="cases" />
        </div>
    </PhoneFrame>
);

const LawyerPanelScreen = () => (
    <PhoneFrame number="02" title="Lawyer panel">
        <div className="screen-scroll">
            <header className="screen-header">
                <button className="round-icon" aria-label="Go back"><ArrowLeft size={18} /></button>
                <div>
                    <span className="screen-eyebrow">YOUR MATCHES</span>
                    <h3>Find a lawyer</h3>
                </div>
                <button className="round-icon" aria-label="Filter lawyers"><Filter size={17} /></button>
            </header>

            <section className="match-banner">
                <div className="match-spark"><Sparkles size={17} /></div>
                <div><strong>Made for your case</strong><span>3 civil law advocates near Nagpur</span></div>
                <ChevronRight size={17} />
            </section>

            <div className="lawyer-list-heading">
                <div><span className="screen-eyebrow">TOP RECOMMENDATIONS</span><h4>Trusted advocates</h4></div>
                <button className="text-button">See all</button>
            </div>

            <article className="lawyer-card featured-lawyer">
                <div className="lawyer-card-top">
                    <div className="lawyer-avatar avatar-one">AS</div>
                    <div className="lawyer-summary">
                        <div className="verified-name">Adv. Ananya Shah <BadgeCheck size={15} /></div>
                        <span className="lawyer-speciality">Civil & property law</span>
                        <span className="lawyer-location"><MapPin size={12} /> Nagpur, Maharashtra</span>
                    </div>
                    <button className="save-lawyer" aria-label="Save lawyer"><Star size={16} /></button>
                </div>
                <div className="lawyer-stats">
                    <div><strong><Star size={13} fill="currentColor" /> 4.9</strong><span>Rating</span></div>
                    <div><strong>12 yrs</strong><span>Experience</span></div>
                    <div><strong>180+</strong><span>Cases</span></div>
                </div>
                <div className="lawyer-match"><Check size={13} /> Strong match for your property dispute</div>
                <div className="lawyer-actions">
                    <button className="message-lawyer"><MessageCircle size={15} /> Message</button>
                    <button className="phone-primary compact">View profile <ArrowRight size={14} /></button>
                </div>
            </article>

            <article className="lawyer-card">
                <div className="lawyer-card-top">
                    <div className="lawyer-avatar avatar-two">RK</div>
                    <div className="lawyer-summary">
                        <div className="verified-name">Adv. Rohan Kulkarni <BadgeCheck size={15} /></div>
                        <span className="lawyer-speciality">Civil litigation</span>
                        <span className="lawyer-location"><MapPin size={12} /> Wardha, Maharashtra</span>
                    </div>
                </div>
                <div className="lawyer-card-footer"><span><Star size={12} fill="currentColor" /> 4.8 · 9 yrs experience</span><ChevronRight size={16} /></div>
            </article>
            <PhoneNavigation active="lawyers" />
        </div>
    </PhoneFrame>
);

const CivilCaseScreen = () => (
    <PhoneFrame number="03" title="Civil case profile">
        <div className="screen-scroll">
            <header className="screen-header">
                <button className="round-icon" aria-label="Go back"><ArrowLeft size={18} /></button>
                <div>
                    <span className="screen-eyebrow">MY CASES</span>
                    <h3>Case profile</h3>
                </div>
                <button className="round-icon" aria-label="More case options">•••</button>
            </header>

            <section className="case-profile-hero">
                <div className="case-profile-image">
                    <img src={README_ART} alt="" />
                    <span className="case-type-mark"><Scale size={18} /></span>
                </div>
                <div className="profile-case-meta">
                    <span className="case-status"><span /> IN PROGRESS</span>
                    <h4>Property boundary dispute</h4>
                    <span className="case-number">CIVIL · CASE NM-2025-0248</span>
                </div>
            </section>

            <section className="case-info-card">
                <div className="card-title-row"><h4>Case overview</h4><button className="text-button">Details</button></div>
                <p>A disagreement over the shared boundary and access path to a family-owned property.</p>
                <div className="case-facts">
                    <span><MapPin size={14} /> Nagpur District</span>
                    <span><CalendarDays size={14} /> Filed 12 Mar 2025</span>
                </div>
            </section>

            <section className="progress-card">
                <div className="card-title-row"><h4>Case progress</h4><span className="progress-percent">2 of 5</span></div>
                <div className="progress-track"><span /></div>
                <div className="timeline">
                    <div className="timeline-item done"><span className="timeline-dot"><Check size={11} /></span><div><strong>Case submitted</strong><small>12 Mar · Documents received</small></div></div>
                    <div className="timeline-item current"><span className="timeline-dot"><Clock3 size={12} /></span><div><strong>Lawyer assigned</strong><small>Adv. Ananya Shah is reviewing your case</small></div></div>
                    <div className="timeline-item"><span className="timeline-dot" /><div><strong>Initial consultation</strong><small>Next step</small></div></div>
                </div>
            </section>

            <section className="assigned-lawyer">
                <div className="lawyer-avatar avatar-one">AS</div>
                <div className="assigned-copy"><span>YOUR ADVOCATE</span><strong>Adv. Ananya Shah</strong><small><BadgeCheck size={12} /> Verified · Civil law</small></div>
                <button className="contact-lawyer" aria-label="Contact lawyer"><Phone size={15} /></button>
                <button className="contact-lawyer" aria-label="Message lawyer"><MessageCircle size={15} /></button>
            </section>

            <section className="documents-card">
                <div className="card-title-row"><h4>Documents</h4><button className="text-button">View all</button></div>
                <div className="document-row"><div className="document-icon"><FileText size={16} /></div><div><strong>Property deed.pdf</strong><small>Added 12 Mar · 2.4 MB</small></div><Paperclip size={14} /></div>
            </section>
            <button className="phone-primary case-chat-button"><MessageCircle size={16} /> Message your lawyer</button>
            <PhoneNavigation active="cases" />
        </div>
    </PhoneFrame>
);

const PhoneMockups = () => (
    <div className="page phone-mockups-page">
        <div className="mockups-intro">
            <div className="mockups-brand"><span className="mockups-brand-icon"><Scale size={19} /></span> NyayMitra</div>
            <span className="mockups-kicker">MOBILE EXPERIENCE · UI CONCEPT</span>
            <h1>Justice, made easier to reach.</h1>
            <p>Three moments in a case journey, thoughtfully designed for your phone.</p>
        </div>
        <div className="mockups-gallery">
            <NewCaseScreen />
            <LawyerPanelScreen />
            <CivilCaseScreen />
        </div>
    </div>
);

export default PhoneMockups;
