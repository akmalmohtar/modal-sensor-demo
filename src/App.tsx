import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  SensorSelectionModal,
  Sensor,
} from "@/components/SensorSelectionModal";
import sampleSensors from "./data/sample-sensors.json";
import seLogo from "../se-logo.png";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSensors, setSelectedSensors] = useState<Sensor[]>([]);

  const handleConfirm = (sensors: Sensor[]) => {
    setSelectedSensors(sensors);
    setIsOpen(false);
    console.log("Selected sensors:", sensors);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <img src={seLogo} alt="SE Logo" className="h-12 w-auto" />
            <h1 className="text-3xl font-bold">Sensor Selection Modal: Demo</h1>
          </div>
          <p className="text-muted-foreground">
            Click the button below to open the sensor selection modal.
          </p>
        </div>

        <Button onClick={() => setIsOpen(true)}>Open Sensor Selection</Button>

        {selectedSensors.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">
              Selected Sensors ({selectedSensors.length})
            </h2>
            <div className="space-y-2">
              {selectedSensors.map((sensor) => (
                <div
                  key={sensor.sensorId}
                  className="p-4 border rounded-lg bg-card"
                >
                  <div className="font-semibold">{sensor.sensorId}</div>
                  <div className="text-sm text-muted-foreground">
                    {sensor.location}
                    {sensor.deviceLabel && ` • ${sensor.deviceLabel}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <SensorSelectionModal
          open={isOpen}
          onOpenChange={setIsOpen}
          sensors={sampleSensors as Sensor[]}
          onConfirm={handleConfirm}
        />
      </div>
    </div>
  );
}

export default App;
