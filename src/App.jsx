
    import './App.css'
    import Navbar from './components/Navbar'
    import Hero from './component/Hero'
     import About     from './components/About'
    import Skills    from './components/Skills'
    import Projects  from './components/Projects'
    import Education from './components/Education'
    import CVUpload  from './components/CVUpload'
    import Contact   from './components/Contact'
    import Footer    from './components/Footer'

   const portfolioData = {
      name:     'Micheal',                    
      title:    'Frontend Developer & UI Designer', 
      bio:      'I build beautiful, responsive web experiences.',
      email:    'michealorubor@gmail.com',
      phone:    '+234 800 000 0000',
      location: 'Lagos, Nigeria',
      github:   'github.com/micheal',
      linkedin: 'linkedin.com/in/micheal',
    }
    
    function App() {
      return (
        <div className="app">
          <Navbar  ownerName={Micheal} /> 
          <Hero
          name={Micheal}
          title="Frontend Develoer & UI Designer "
          bio="I build beautiful, responive web exerience that make users smile."
          />
             <About
            name={Micheal}
            bio={'I build beautiful, responsive web experiences.'}
            email={'michealorubor@gmail.com'}
            phone={'+234 090 632 230 83'}
            location={'Lagos, Nigeria'}
            github={'github.com/micheal'}
            linkedin={'linkedin.com/in/micheal'}
          />
          <Skills />
          <Projects />
          <Education />
          <CVUpload />
          <Contact />
          <Footer ownerName={Micheal} />
        </div>
      )
    }
    export default App

