import React from 'react'
import MotivationSection from '../components/home/MotivationSection/MotivationSection'
import TalkSection from '../components/home/TalkSection/TalkSection'
import ScrollSlider from '../components/animation/ScrollSlider'
import TutorSection from '../components/home/RelationshipSection/TutorSection'
const Page = () => {
  return (
    <ScrollSlider>
      <div style={{ height: "100vh", background: "#ffffff" }}>
        <MotivationSection />
      </div>

      <div style={{ height: "160vh", background: "#f7f9fc" }}>
        <TalkSection />
      </div>
      <div style={{ background: "#d7e3fc" }}>
        <TutorSection />
      </div>
    </ScrollSlider>
  )
}

export default Page
