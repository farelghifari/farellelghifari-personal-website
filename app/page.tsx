import { HeroSection } from '@/components/hero-section'
import { HomeShowcase } from '@/components/home-showcase'
import { portfolioData } from '@/data/portfolio'

export default function Home() {
  return (
    <div className="relative">
      <HeroSection
        name={portfolioData.profile.name}
        title={portfolioData.profile.title}
        bio={portfolioData.profile.bio}
        profileImage={portfolioData.profile.profileImage}
      />
      <HomeShowcase />
    </div>
  )
}
