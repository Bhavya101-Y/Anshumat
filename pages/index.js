import Head from 'next/head'
import { useState } from 'react'

export default function Home() {
  const [reg, setReg] = useState({name:'', email:'', program:''})
  const [contact, setContact] = useState({name:'', email:'', message:''})
  const [status, setStatus] = useState('')

  function handleRegChange(e){
    setReg({...reg, [e.target.name]: e.target.value})
  }

  function handleContactChange(e){
    setContact({...contact, [e.target.name]: e.target.value})
  }

  async function submitRegistration(e){
    e.preventDefault()
    if(!reg.name || !reg.email || !reg.program){
      setStatus('Please fill all registration fields.')
      return
    }
    setStatus('Submitting...')
    try{
      await fetch('/api/register', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(reg)
      })
      setStatus('Registration submitted — thank you!')
      setReg({name:'', email:'', program:''})
    }catch(err){
      setStatus('Submission failed. Try again later.')
    }
  }

  async function submitContact(e){
    e.preventDefault()
    if(!contact.name || !contact.email || !contact.message){
      setStatus('Please fill all contact fields.')
      return
    }
    setStatus('Sending message...')
    try{
      await fetch('/api/contact', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(contact)
      })
      setStatus('Message sent — we will reply soon!')
      setContact({name:'', email:'', message:''})
    }catch(err){
      setStatus('Sending failed. Try again later.')
    }
  }

  return (
    <>
      <Head>
        <title>Anshumat Foundation</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Header */}
      <header className="bg-primary text-white py-5">
        <div className="container text-center">
          <h1 className="display-5 fw-bold">Anshumat Foundation</h1>
          <p className="lead">Empowering lives through knowledge, mentorship & career development.</p>
          <a className="btn btn-light btn-lg me-2" href="#programs">Our Programs</a>
          <a className="btn btn-outline-light btn-lg" href="#get-involved">Get Involved</a>
        </div>
      </header>

      <main className="py-5">
        {/* About Section */}
        <section className="container mb-5" id="about">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2>About Us</h2>
              <p>Anshumat Foundation is a Section 8 non-profit empowering students and young professionals through mentorship, career guidance, and skill development.</p>
              <ul>
                <li>Mission: Build opportunity through knowledge.</li>
                <li>Vision: Equitable access to career growth.</li>
                <li>Values: Trust · Professionalism · Impact</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section className="bg-light py-5" id="programs">
          <div className="container">
            <h2 className="mb-4">Our Programs</h2>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">Mentorship Program</h5>
                    <p className="card-text">One-on-one mentorship with industry professionals.</p>
                    <a className="btn btn-primary" href="#get-involved">Register</a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">Career Workshops</h5>
                    <p className="card-text">Resume building, interview prep, soft skills.</p>
                    <a className="btn btn-primary" href="#get-involved">Register</a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card h-100 shadow-sm">
                  <div className="card-body">
                    <h5 className="card-title">Knowledge Sessions</h5>
                    <p className="card-text">Guest lectures and recorded resources on emerging technologies.</p>
                    <a className="btn btn-primary" href="#resources">Explore</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Registration Section */}
        <section className="container py-5" id="get-involved">
          <h2>Get Involved</h2>
          <div className="row">
            <div className="col-md-6">
              <h5>Register</h5>
              <form onSubmit={submitRegistration}>
                <input name="name" value={reg.name} onChange={handleRegChange} className="form-control mb-3" placeholder="Full Name" />
                <input name="email" type="email" value={reg.email} onChange={handleRegChange} className="form-control mb-3" placeholder="Email" />
                <select name="program" value={reg.program} onChange={handleRegChange} className="form-select mb-3">
                  <option value="">Select Program</option>
                  <option>Mentorship</option>
                  <option>Workshops</option>
                  <option>Knowledge Sessions</option>
                </select>
                <button className="btn btn-primary">Submit</button>
              </form>
            </div>
            <div className="col-md-6">
              <h5>Contact</h5>
              <form onSubmit={submitContact}>
                <input name="name" value={contact.name} onChange={handleContactChange} className="form-control mb-3" placeholder="Name" />
                <input name="email" type="email" value={contact.email} onChange={handleContactChange} className="form-control mb-3" placeholder="Email" />
                <textarea name="message" value={contact.message} onChange={handleContactChange} className="form-control mb-3" placeholder="Message" rows="4"></textarea>
                <button className="btn btn-primary">Send</button>
              </form>
            </div>
          </div>
          <div className="mt-3 text-muted">{status}</div>
        </section>
      </main>

      <footer className="bg-dark text-white py-4 text-center">
        © {new Date().getFullYear()} Bhavya. All rights reserved.
      </footer>
    </>
  )
}
