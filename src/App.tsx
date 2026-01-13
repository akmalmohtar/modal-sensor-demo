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

        <footer className="mt-12 pt-8 border-t border-border">
          <div className="text-left space-y-2">
            <p className="text-sm text-muted-foreground">
              <strong>Developed By:</strong> akmalmohtar
            </p>
            <p className="text-sm text-muted-foreground">
              <a
                href="https://github.com/akmalmohtar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
            </p>
            <p className="text-xs text-muted-foreground mt-4">
              Modal Sensor Selection Demo • Built with React & TypeScript
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
