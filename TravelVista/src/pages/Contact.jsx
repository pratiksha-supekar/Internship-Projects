import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import PageHero from '../components/PageHero'

export default function Contact() {
  const [form, setForm] = useState({name:'',email:'',interest:'',message:''})
  const [submitted, setSubmitted] = useState(false)
  const update = e => setForm({...form,[e.target.name]:e.target.value})
  const submit = e => { e.preventDefault(); setSubmitted(true) }
  return <>
    <PageHero eyebrow="LET'S TALK TRAVEL" title={<>Your next story<br /><em>starts with hello.</em></>} description="Have a place in mind, a question, or just need a little inspiration? We'd love to hear from you." image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2000&q=85"/>
    <section className="container contact-section"><div className="contact-copy"><span className="eyebrow">WE'RE ALL EARS</span><h2>Tell us what<br /><em>you're dreaming of.</em></h2><p>Share a little about the trip you're imagining. This demo form shows a confirmation locally; it does not send data to a server.</p><div className="contact-detail"><Mail/><div><strong>Email</strong><span>hello@travelvista.example</span></div></div><div className="contact-detail"><Phone/><div><strong>Phone</strong><span>+1 (555) 010-2040</span></div></div><div className="contact-detail"><MapPin/><div><strong>Our outlook</strong><span>Everywhere, with curiosity</span></div></div></div>
      <form className="contact-form" onSubmit={submit}>{submitted ? <div className="success-state"><span className="success-icon"><Send/></span><h3>Thanks for saying hello!</h3><p>Your message has been captured in this demo. No backend or email service is connected.</p><button type="button" className="btn btn-dark" onClick={()=>{setSubmitted(false);setForm({name:'',email:'',interest:'',message:''})}}>Send another message</button></div> : <><div className="form-row"><label>Your name<input required name="name" value={form.name} onChange={update} placeholder="Your name"/></label><label>Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label></div><label>What are you dreaming about?<select name="interest" value={form.interest} onChange={update}><option value="">Choose a trip type</option><option>Beach escape</option><option>City & culture</option><option>Mountain adventure</option><option>Something else</option></select></label><label>Your message<textarea required rows="5" name="message" value={form.message} onChange={update} placeholder="Tell us a little about your plans..."/></label><button className="btn btn-dark" type="submit">Send your message <Send size={16}/></button></>}</form>
    </section>
  </>
}