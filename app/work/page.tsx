import PageHeader from '@/components/PageHeader'
import PortfolioGrid from '@/components/PortfolioGrid'

export const metadata = {
  title: 'Work',
}

export default function WorkPage() {
  return (
    <div className="pt-24">
      <PageHeader
        title="Selected Work"
        subtitle="A curated collection of projects that represent our best thinking, craft, and collaboration with visionary clients."
      />
      <PortfolioGrid />
    </div>
  )
}
