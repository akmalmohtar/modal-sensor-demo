# Sensor Selection Modal

A React component for selecting sensors with filtering and search capabilities, built with shadcn/ui and Tailwind CSS.

## Features

- **Modal Dialog**: Uses shadcn Dialog component with proper accessibility
- **Location Filtering**: Filter sensors by location (San Diego, New York, Austin, Chicago)
- **Search**: Real-time search by Sensor ID
- **Multi-select**: Select multiple sensors with checkboxes
- **Select All**: Select/deselect all filtered sensors at once
- **Visual Feedback**: Highlighted selected items, status badges, and active filter count
- **Responsive Design**: Works on mobile and desktop
- **Status Badges**: Color-coded status indicators (Active, Inactive, Warning)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Usage

```tsx
import { SensorSelectionModal, Sensor } from "@/components/SensorSelectionModal"

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false)
  const sensors: Sensor[] = [...] // Your sensor data

  const handleConfirm = (selectedSensors: Sensor[]) => {
    console.log("Selected:", selectedSensors)
  }

  return (
    <SensorSelectionModal
      open={isOpen}
      onOpenChange={setIsOpen}
      sensors={sensors}
      onConfirm={handleConfirm}
    />
  )
}
```

## Sensor Data Structure

The component accepts sensor data with the following structure:

```typescript
interface Sensor {
  sensorId: string
  deviceType?: string
  deviceId?: string
  deviceLabel?: string
  ipAddress?: string
  sensorLabel?: string
  sensorType?: string
  sensorUnit?: string
  location?: string // Will be extracted from deviceLabel if not provided
  status?: "active" | "inactive" | "warning"
  temperature?: number
  humidity?: number
  lastUpdated?: string
}
```

## Components Used

- **Dialog**: Modal container
- **Select**: Location filter dropdown
- **Input**: Search input field
- **Checkbox**: Sensor selection
- **Button**: Action buttons
- **Badge**: Status indicators and filter count

## Styling

The component uses Tailwind CSS with shadcn/ui design tokens. Customize colors and spacing in `tailwind.config.js` and `src/index.css`.
