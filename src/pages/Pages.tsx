import { lazy, Suspense, useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles, BrainCircuit, GraduationCap, Code2, Layers3, Send, MessageCircle, Mail, MapPin, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SceneKind } from '../components/three/Scene';
const Scene = lazy(() => import('../components/three/Scene'));
import { Eyebrow, SectionHeading, DivisionCards, FeatureStrip, ServiceGrid, WorkflowSteps, Benefits, CTA, StatRow, ProductPreview, AIAnalyticsVisual } from '../components/Sections';
import { courses, services, aiServices, internships, projects } from '../data/site';
import { ContactFormScene } from '../components/three/Scene';

function Hero({kind,title,accent,desc,primary='Explore our services',secondary='Start your journey'}:{kind:SceneKind,title:string,accent?:string,desc:string,primary?:string,secondary?:string}){return <section className={`hero hero-${kind}`}><Suspense fallback={<div className="scene-canvas scene-fallback"/>}><Scene kind={kind}/></Suspense><div className="hero-grid wrap"><motion.div className="hero-copy" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.7}}><Eyebrow>INTELLIA NEXTGEN SOLUTIONS <span className="eyebrow-dot">●</span> LEARN · INNOVATE · BUILD · GROW</Eyebrow><h1>{title} {accent&&<em>{accent}</em>}</h1><p>{desc}</p><div className="hero-actions"><Link className="button button-primary" to={kind==='home'?'/services':'/contact'}>{primary}<ArrowRight size={17}/></Link><Link className="button button-ghost" to={kind==='home'?'/training':'/projects'}>{secondary}<ArrowUpRight size={16}/></Link></div><div className="hero-proof"><span className="proof-avatars"><i>I</i><i>N</i><i>+</i></span><span>Technology, talent<br/><b>and ideas in motion.</b></span></div></motion.div><div className="hero-visual"><div className="visual-label label-top"><span/> DIGITAL WORKSPACE <b>01 / 08</b></div><div className="visual-caption"><span>INTELLIA / NEXTGEN</span><b>{kind==='ai'?'INTELLIGENCE, REIMAGINED':kind==='training'?'LEARN BY BUILDING':kind==='services'?'ENGINEERED TO EVOLVE':kind==='about'?'A CONNECTED FUTURE':'DESIGNED FOR WHAT’S NEXT'}</b></div></div></div><div className="hero-bottom wrap"><span>SCROLL TO EXPLORE</span><div/><span>EST. FOR THE NEXT GENERATION</span></div></section>}

export function Home(){return <><Hero kind="home" title="Transforming Ideas Into" accent="Digital Excellence." desc="Empowering individuals and businesses through industry-focused IT education, innovative software development, and intelligent AI solutions."/><section className="section wrap intro-section"><div className="intro-label"><Eyebrow>WHO WE ARE</Eyebrow><span>01 — 03</span></div><div className="intro-content"><h2>Technology is the tool.<br/><em>Progress is the purpose.</em></h2><p>Intellia NextGen Solutions brings learning, engineering and intelligent innovation together to help people and businesses move forward with confidence.</p><Link className="text-link" to="/about">Discover Intellia <ArrowUpRight size={17}/></Link></div></section><section className="section divisions-section"><div className="wrap"><SectionHeading eyebrow="ONE ECOSYSTEM. THREE SPECIALIZATIONS." title="Three ways to move forward." desc="A connected ecosystem built to help you learn new skills, engineer better experiences and unlock the potential of AI."/><DivisionCards/></div></section><section className="section wrap why-section"><div className="why-copy"><Eyebrow>THE INTELLIA APPROACH</Eyebrow><h2>Curiosity today.<br/><em>Capability tomorrow.</em></h2><p>We believe meaningful progress happens when strong fundamentals meet bold thinking. Every experience is designed around practical outcomes and continuous growth.</p><Link to="/about" className="text-link">Why Intellia <ArrowUpRight size={17}/></Link></div><div className="why-visual"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="why-core"><Sparkles size={35}/><b>IN<span>+</span></b><small>FUTURE IN MOTION</small></div><span className="orbit-tag tag-a">LEARN</span><span className="orbit-tag tag-b">INNOVATE</span><span className="orbit-tag tag-c">BUILD</span><span className="orbit-tag tag-d">GROW</span></div></section><section className="section feature-section"><div className="wrap"><SectionHeading eyebrow="WHY CHOOSE INTELLIA" title="Built around your next step."/><FeatureStrip/></div></section><section className="section wrap"><SectionHeading eyebrow="OUR CAPABILITIES" title="Technology expertise with a human focus." desc="From the first learning milestone to complex digital delivery, explore the capabilities across our ecosystem."/><div className="expertise-grid">{[['01','Development','Modern web, application and enterprise engineering.'],['02','Data & Analytics','Clearer insights from meaningful data.'],['03','AI & Automation','Intelligent experiences and connected workflows.']].map(([n,t,d])=><div className="expertise-card" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div></section><section className="section internship-band"><div className="wrap internship-inner"><div><Eyebrow>YOUR CAREER, IN MOTION</Eyebrow><h2>Learn it. Build it.<br/><em>Show the world.</em></h2><p>Get closer to the work with practical internship experiences, project exposure and guided skill development.</p><Link to="/internships" className="button button-primary">Explore internships <ArrowRight size={17}/></Link></div><div className="internship-art"><div className="floating-code">&lt;build /&gt;<br/><span>const future = 'yours';</span><br/>deploy(ideas);</div><div className="floating-cube"/><div className="floating-badge"><GraduationCap/><b>MAKE IT<br/>REAL</b></div></div></div></section><section className="section wrap"><SectionHeading eyebrow="SELECTED CONCEPTS" title="Ideas made tangible." desc="A preview of the kinds of digital experiences we aim to design and deliver. These are clearly labeled concept projects."/><div className="project-mini-grid">{projects.slice(0,3).map((p,i)=><Link to="/projects" className="project-mini" key={p.name}><span>CONCEPT / 0{i+1}</span><div className={`project-art art-${i}`}><div/><i/><b>{p.name.split(' ')[0]}</b></div><h3>{p.name}</h3><p>{p.desc}</p><span className="text-link">View concept <ArrowUpRight size={15}/></span></Link>)}</div></section><div className="wrap"><CTA title="Your next big idea starts here." desc="Tell us what you’re imagining. We’ll help you explore the possibilities." button="Let’s talk"/></div></>}

export function About(){return <><Hero kind="about" title="Building the Future Through" accent="Technology." desc="Intellia NextGen Solutions is a technology-driven organization dedicated to developing future-ready professionals and delivering innovative digital solutions." primary="Explore our ecosystem" secondary="Meet our approach"/><section className="section wrap split-section"><div><Eyebrow>OUR STORY</Eyebrow><h2>Progress is never<br/><em>a solo journey.</em></h2></div><div><p className="lead">We bring education, software engineering and applied AI into one connected ecosystem.</p><p>Our focus is to make technology more approachable, useful and impactful — creating space for people to grow their skills and for organizations to solve meaningful challenges.</p><StatRow/></div></section><section className="section ceo-section"><div className="wrap ceo-layout"><div className="ceo-portrait"><div className="ceo-frame"><img src="/ceo.png" alt="Mayur Vishwasrao, Founder and CEO of Intellia NextGen Solutions"/></div><div className="ceo-status"><span/><b>Leadership at Intellia</b></div></div><div className="ceo-copy"><Eyebrow>LEADERSHIP</Eyebrow><h2>Vision with purpose.<br/><em>Leadership with impact.</em></h2><blockquote>“Our mission is to connect education, engineering and intelligent innovation to help every person and organization move confidently toward the future.”</blockquote><div className="ceo-signature"><span>FOUNDER & CEO</span><b>Mayur Vishwasrao</b></div></div></div></section><section className="section vision-section"><div className="wrap"><SectionHeading eyebrow="OUR NORTH STAR" title="Purpose that moves us forward."/><div className="purpose-grid"><article><span>01 / VISION</span><h3>Empower possibility.</h3><p>To empower individuals and businesses through technology and innovation.</p></article><article><span>02 / MISSION</span><h3>Make progress practical.</h3><p>To deliver quality IT education, intelligent digital solutions, and future-ready technology experiences.</p></article></div></div></section><section className="section wrap"><SectionHeading eyebrow="WHAT GUIDES US" title="Principles behind every possibility."/><div className="values-grid">{['Innovation','Excellence','Learning','Integrity','Growth'].map((v,i)=><div key={v}><span>0{i+1}</span><h3>{v}</h3><p>{['Challenge convention and explore better ways.','Care about craft, quality and outcomes.','Stay curious and keep moving forward.','Be transparent, thoughtful and accountable.','Create momentum for people and ideas.'][i]}</p></div>)}</div></section><div className="wrap"><CTA title="Let’s shape what comes next."/></div></>}

export function Training(){return <><Hero kind="training" title="Learn Today." accent="Lead Tomorrow." desc="Industry-oriented IT training designed to transform beginners into skilled technology professionals." primary="Explore courses" secondary="Talk to our team"/><section className="section wrap"><SectionHeading eyebrow="INTELLIA ACADEMY" title="Skills that move careers forward." desc="Explore learning pathways built around practical knowledge, guided practice and the confidence to create."/><ServiceGrid items={courses} kind="course"/></section><section className="section academy-band"><div className="wrap split-section"><div><Eyebrow>LEARNING THAT GOES BEYOND THEORY</Eyebrow><h2>Learn by doing.<br/><em>Grow by creating.</em></h2><p>Build confidence through structured learning, practical exercises and opportunities to apply new skills to real-world scenarios.</p></div><div><Benefits items={['Practical Training','Live Project Exposure','Industry-Oriented Curriculum','Internship Opportunities','Career Guidance']}/></div></div></section><section className="section wrap"><SectionHeading eyebrow="YOUR LEARNING JOURNEY" title="A clearer path from learning to doing."/><WorkflowSteps/></section><div className="wrap"><CTA title="Ready to take the next step?" button="Explore learning options"/></div></>}

export function Services(){return <><Hero kind="services" title="Engineering Digital Solutions" accent="That Drive Growth." desc="Thoughtful software development that connects your business goals with dependable, scalable digital experiences." primary="Discuss your project" secondary="Explore capabilities"/><section className="section wrap"><SectionHeading eyebrow="INTELLIA TECHNOLOGIES" title="Engineering built around your goals." desc="From customer-facing experiences to connected enterprise systems, we help turn complex requirements into clear solutions."/><ServiceGrid items={services}/></section><section className="section process-section"><div className="wrap"><SectionHeading eyebrow="HOW WE WORK" title="From first thought to confident launch."/><WorkflowSteps/><p className="process-note">A collaborative, iterative process with clarity at every stage.</p></div></section><section className="section wrap"><div className="tech-stack-panel"><div><Eyebrow>ENGINEERING FOUNDATIONS</Eyebrow><h2>Modern tools.<br/><em>Thoughtful architecture.</em></h2><p>Our requested technology direction includes React, TypeScript, Three.js, Java Spring Boot and PostgreSQL, selected to support responsive experiences and dependable services.</p></div><div className="stack-tags">{['React','TypeScript','Three.js','Tailwind CSS','Spring Boot','REST APIs','PostgreSQL','Cloud-ready'].map(x=><span key={x}>{x}</span>)}</div></div></section><div className="wrap"><CTA title="Have a challenge worth solving?" desc="Share your goals and let’s explore the right digital approach." button="Discuss your project"/></div></>}

export function AI(){return <><Hero kind="ai" title="Intelligence That Transforms" accent="Possibilities." desc="Building intelligent AI-powered solutions to transform business operations, unlock insight and improve productivity." primary="Explore AI solutions" secondary="Discover EduAI"/><section className="section wrap ai-solutions-section"><SectionHeading eyebrow="INTELLIA AI LABS" title="Make intelligence work for you." desc="Explore practical AI capabilities designed to connect information, people and business workflows."/><ServiceGrid items={aiServices} kind="ai"/></section><section className="section ai-analytics-section"><div className="wrap ai-analytics-layout"><div><Eyebrow>NEURAL INTELLIGENCE</Eyebrow><h2>From connected data<br/><em>to confident decisions.</em></h2><p>We combine intelligent models, automation and clear analytics to turn complex signals into practical action.</p><div className="ai-metrics"><div><strong>24/7</strong><span>Intelligent monitoring</span></div><div><strong>360°</strong><span>Connected insights</span></div><div><strong>Live</strong><span>Actionable analytics</span></div></div><Link to="/contact" className="button button-primary">Build an AI solution <ArrowRight size={17}/></Link></div><AIAnalyticsVisual/></div></section><section className="section product-section"><div className="wrap product-layout"><div><Eyebrow>FEATURED PRODUCT CONCEPT</Eyebrow><div className="eduai-lockup"><span>✳</span><b>INTELLIA <em>EDUAI</em></b></div><h2>One intelligent platform.<br/><em>A more connected institute.</em></h2><p className="lead">AI-Powered Management Platform for Coaching and Training Institutes.</p><p>EduAI is a product concept that brings day-to-day institute operations and AI-enabled learning support into one connected experience.</p><Benefits items={['Student Management','Admission Management','Fees Management','Attendance','AI Study Assistant','WhatsApp Integration']} /><Link to="/contact" className="button button-primary">Explore AI solutions <ArrowRight size={17}/></Link></div><ProductPreview/></div></section><div className="wrap"><CTA title="Let’s make AI useful." desc="Start with a challenge. Discover an intelligent way forward." button="Talk to AI Labs"/></div></>}

export function Internships(){return <><Hero kind="internships" title="Start Your Technology Career" accent="With Real-World Experience." desc="Build practical capability, strengthen your portfolio and explore the work behind modern technology." primary="Apply for internship" secondary="Explore programs"/><section className="section wrap"><SectionHeading eyebrow="INTELLIA INTERNSHIPS" title="Choose a direction. Start building." desc="Explore internship pathways designed to help you practice, learn and demonstrate your skills."/><ServiceGrid items={internships} kind="course"/></section><section className="section academy-band"><div className="wrap split-section"><div><Eyebrow>MORE THAN A LINE ON YOUR CV</Eyebrow><h2>Experience that<br/><em>moves you forward.</em></h2><p>Develop confidence through structured practice, meaningful guidance and project-oriented learning.</p></div><Benefits items={['Practical Projects','Technical Mentorship','Skill Development','Project Portfolio']}/></div></section><div className="wrap"><CTA title="Take your first step into tech." button="Apply for internship"/></div></>}

export function Projects(){const [filter,setFilter]=useState('All');const filters=['All','AI-powered Applications','Education Management Systems','Business Automation Platforms','Web Applications','Data Analytics Dashboards'];const shown=projects.filter(p=>filter==='All'||p.category===filter||filter==='Education Management Systems'&&p.name==='Intellia EduAI');return <><Hero kind="projects" title="Innovation Built Into" accent="Every Project." desc="Explore a gallery of digital product concepts and the kinds of experiences Intellia is built to create." primary="Discuss a concept" secondary="Explore capabilities"/><section className="section wrap"><SectionHeading eyebrow="SELECTED WORK / CONCEPT GALLERY" title="A portfolio of possibilities." desc="The following are illustrative demo concepts, not claims of completed client deployments."/><div className="filter-row">{filters.map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><div className="portfolio-grid">{shown.map((p,i)=><motion.article layout className="portfolio-card" key={p.name}><div className={`portfolio-art art-${i%4}`}><span>DEMO CONCEPT / {String(i+1).padStart(2,'0')}</span><div className="mock-window"><i/><i/><i/><div className="mock-lines"/><div className="mock-bars">{[30,55,42,80,65].map((v,j)=><b style={{height:`${v}%`}} key={j}/>)}</div></div><b className="art-word">{p.name.split(' ')[0]}</b></div><div className="portfolio-info"><span>{p.type} · DEMO CONCEPT</span><h3>{p.name}</h3><p>{p.desc}</p><div className="stack-tags small">{p.stack.map(s=><span key={s}>{s}</span>)}</div><Link to="/contact" className="text-link">Discuss a similar solution <ArrowUpRight size={15}/></Link></div></motion.article>)}</div></section><div className="wrap"><CTA title="Have an idea for the gallery?" desc="Let’s turn your next concept into a thoughtful digital experience." button="Start a project"/></div></>}


import emailjs from '@emailjs/browser';

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: ''
  });

  const update = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitError('');

    // Basic validation
    if (form.name.trim().length < 2) {
      setSubmitError('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setSubmitError('Please enter a valid email address.');
      return;
    }

    if (!form.interest) {
      setSubmitError('Please select an area of interest.');
      return;
    }

    if (form.message.trim().length < 10) {
      setSubmitError('Message must contain at least 10 characters.');
      return;
    }

    // EmailJS configuration
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const toEmail = import.meta.env.VITE_EMAILJS_TO_EMAIL;

    if (!serviceId || !templateId || !publicKey || !toEmail) {
      setSubmitError(
        'Email service is not configured. Please try again later.'
      );
      return;
    }

    setLoading(true);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone || 'Not provided',
          interest: form.interest,
          message: form.message,
          reply_to: form.email,
          to_email: toEmail,
          to_name: 'Intellia NextGen Solutions',
          subject: `New ${form.interest} enquiry from ${form.name}`
        },
        {
          publicKey: publicKey
        }
      );

      // Email sent successfully
      setSent(true);

      setForm({
        name: '',
        email: '',
        phone: '',
        interest: '',
        message: ''
      });

    } catch (error) {
      console.error('EmailJS Error:', error);

      setSubmitError(
        'Unable to send your enquiry. Please try again later.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Hero
        kind="contact"
        title="Let’s Build Something"
        accent="Extraordinary Together."
        desc="Have a learning goal, a business challenge or an idea worth exploring? We’d love to hear what you have in mind."
        primary="Send an enquiry"
        secondary="Explore our work"
      />

      <section className="section wrap contact-layout">

        <div className="contact-copy">
          <Eyebrow>START A CONVERSATION</Eyebrow>

          <h2>
            Good things begin
            <br />
            <em>with a hello.</em>
          </h2>

          <p>
            Tell us a little about what you’re looking for.
            Our team can take it from there.
          </p>

          <div className="contact-method">
            <div><Mail /></div>
            <span>
              <small>EMAIL</small>
              <a href="mailto:analytica22012000@gmail.com">analytica22012000@gmail.com</a>
            </span>
          </div>

          <div className="contact-method">
            <div><MessageCircle /></div>
            <span>
              <small>WHATSAPP</small>
              <a href="https://wa.me/919730179284" target="_blank" rel="noreferrer">+91 97301 79284</a>
            </span>
          </div>

          <div className="contact-method">
            <div><Clock3 /></div>
            <span>
              <small>RESPONSE</small>
              <b>We’ll follow up using your details.</b>
            </span>
          </div>

          <div className="contact-note">
            <MapPin size={17} />
            SP Infocity, Hadapsar, Pune
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <ContactFormScene />

          <div className="form-heading">
            <span>01 / ENQUIRY FORM</span>
            <b>How can we help?</b>
          </div>

          {sent ? (
            <div className="form-success">
              <div>✓</div>

              <h3>Thank you for reaching out!</h3>

              <p>
                Your enquiry has been successfully sent.
                Our team will get back to you soon.
              </p>

              <button
                type="button"
                className="button button-primary"
                onClick={() => {
                  setSent(false);
                  setSubmitError('');
                }}
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label>
                  Full Name

                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Your name"
                  />
                </label>

                <label>
                  Email Address

                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={update}
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <div className="form-row">
                <label>
                  Phone Number

                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={update}
                    placeholder="Your phone number"
                  />
                </label>

                <label>
                  Interested In

                  <select
                    required
                    name="interest"
                    value={form.interest}
                    onChange={update}
                  >
                    <option value="">Choose an area</option>

                    {[
                      'IT Training',
                      'Software Development',
                      'AI Solutions',
                      'Internship',
                      'Corporate Training',
                      'Other'
                    ].map((x) => (
                      <option key={x} value={x}>
                        {x}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label>
                Message

                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={update}
                  placeholder="Tell us about your goals or project..."
                />
              </label>

              {submitError && (
                <p className="error" role="alert">
                  {submitError}
                </p>
              )}

              <button
                className="button button-primary submit-button"
                type="submit"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Submit enquiry'}

                {!loading && <Send size={16} />}
              </button>

              <small className="form-disclaimer">
                Your information is securely transmitted through
                our email service and used to respond to your enquiry.
              </small>
            </>
          )}
        </form>
      </section>

      <div className="wrap">
        <CTA
          title="Not sure where to begin?"
          desc="Explore our three divisions and find the right place to start."
          button="Explore our divisions"
        />
      </div>
    </>
  );
}

