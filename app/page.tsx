import { HeroSection } from '@/components/hero-section'
import { PreviewCards } from '@/components/preview-card'
import { portfolioData } from '@/data/portfolio'

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <HeroSection
        name={portfolioData.profile.name}
        title={portfolioData.profile.title}
        bio={portfolioData.profile.bio}
        profileImage={portfolioData.profile.profileImage}
      />

      <PreviewCards />
    </div>
  )
}
