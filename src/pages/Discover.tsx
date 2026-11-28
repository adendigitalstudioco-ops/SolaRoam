import PlaceholderScreen from '../components/PlaceholderScreen'
import { DEMO_CITY } from '../config/demo'
import { useAppStore } from '../store/useAppStore'

export default function Discover() {
  const selectedCity = useAppStore((s) => s.selectedCity)

  return (
    <PlaceholderScreen
      eyebrow="City"
      title="Discover"
      chip={selectedCity?.name ?? DEMO_CITY}
      description="The map, nearby places, and memory card routes will be here in the next step."
      icon="map-pin"
    />
  )
}
