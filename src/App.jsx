import './App.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Eligibility from './components/Eligibility/Eligibility';
import Process from './components/Process/Process';
import Challenges from './components/Challenges/Challenges';
import WhyParticipate from './components/WhyParticipate/WhyParticipate';
import ScheduleTimeline from './components/ScheduleTimeline/ScheduleTimeline';
import Rewards from './components/Rewards/Rewards';
import ImageCollage from './components/ImageCollage/ImageCollage';
import FAQ from './components/FAQ/FAQ';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main className="app-container">
        <Hero />
        <About />
        <Eligibility />
        <Process />
        <Challenges />
        <WhyParticipate />
        <ScheduleTimeline />
        <Rewards />
        <ImageCollage />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

export default App;
