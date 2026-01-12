import { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Sensor {
  sensorId: string;
  deviceType?: string;
  deviceId?: string;
  deviceLabel?: string;
  ipAddress?: string;
  sensorLabel?: string;
  sensorType?: string;
  sensorUnit?: string;
  // Extended fields for display
  location?: string;
}

interface SensorSelectionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sensors: Sensor[];
  onConfirm: (selectedSensors: Sensor[]) => void;
}

const LOCATIONS = [
  "All Locations",
  "San Diego",
  "New York",
  "Austin",
  "Chicago",
];

export function SensorSelectionModal({
  open,
  onOpenChange,
  sensors,
  onConfirm,
}: SensorSelectionModalProps) {
  const [selectedSensorIds, setSelectedSensorIds] = useState<Set<string>>(
    new Set()
  );
  const [locationFilter, setLocationFilter] = useState<string>("All Locations");
  const [typeFilter, setTypeFilter] = useState<string>("All Types");
  const [labelFilter, setLabelFilter] = useState<string>("All Labels");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Process sensors to extract location if not provided
  const processedSensors = useMemo(() => {
    return sensors.map((sensor) => {
      // Extract location from deviceLabel if not provided
      let location = sensor.location;
      if (!location && sensor.deviceLabel) {
        // Try to extract location from deviceLabel (e.g., "C3_pod10_TO_A" -> "San Diego")
        // This is a simple mapping - adjust based on your actual data
        const label = sensor.deviceLabel.toLowerCase();
        if (label.includes("san diego") || label.includes("sd")) {
          location = "San Diego";
        } else if (label.includes("new york") || label.includes("ny")) {
          location = "New York";
        } else if (label.includes("austin") || label.includes("tx")) {
          location = "Austin";
        } else if (label.includes("chicago") || label.includes("il")) {
          location = "Chicago";
        } else {
          // Default to first location if can't determine
          location = "San Diego";
        }
      }
      if (!location) {
        location = "San Diego"; // Default fallback
      }

      return {
        ...sensor,
        location,
      };
    });
  }, [sensors]);

  // Extract unique types and labels for filter options
  const uniqueTypes = useMemo(() => {
    const types = new Set<string>();
    processedSensors.forEach((sensor) => {
      if (sensor.deviceType) {
        types.add(sensor.deviceType);
      }
    });
    return Array.from(types).sort();
  }, [processedSensors]);

  const uniqueLabels = useMemo(() => {
    const labels = new Set<string>();
    processedSensors.forEach((sensor) => {
      if (sensor.sensorLabel) {
        labels.add(sensor.sensorLabel);
      }
    });
    return Array.from(labels).sort();
  }, [processedSensors]);

  // Filter sensors based on location, type, label, and search query
  const filteredSensors = useMemo(() => {
    return processedSensors.filter((sensor) => {
      const matchesLocation =
        locationFilter === "All Locations" ||
        sensor.location === locationFilter;

      const matchesType =
        typeFilter === "All Types" || sensor.deviceType === typeFilter;

      const matchesLabel =
        labelFilter === "All Labels" || sensor.sensorLabel === labelFilter;

      if (searchQuery === "") {
        return matchesLocation && matchesType && matchesLabel;
      }

      const query = searchQuery.toLowerCase();
      const matchesSearch =
        sensor.sensorId?.toLowerCase().includes(query) ||
        sensor.deviceType?.toLowerCase().includes(query) ||
        sensor.deviceLabel?.toLowerCase().includes(query) ||
        sensor.ipAddress?.toLowerCase().includes(query);

      return matchesLocation && matchesType && matchesLabel && matchesSearch;
    });
  }, [processedSensors, locationFilter, typeFilter, labelFilter, searchQuery]);

  // Calculate active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (locationFilter !== "All Locations") count++;
    if (typeFilter !== "All Types") count++;
    if (labelFilter !== "All Labels") count++;
    if (searchQuery !== "") count++;
    return count;
  }, [locationFilter, typeFilter, labelFilter, searchQuery]);

  // Handle individual sensor selection
  const handleSensorToggle = (sensorId: string) => {
    setSelectedSensorIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(sensorId)) {
        newSet.delete(sensorId);
      } else {
        newSet.add(sensorId);
      }
      return newSet;
    });
  };

  // Handle select all
  const handleSelectAll = () => {
    if (
      filteredSensors.every((sensor) => selectedSensorIds.has(sensor.sensorId))
    ) {
      // Deselect all filtered sensors
      setSelectedSensorIds((prev) => {
        const newSet = new Set(prev);
        filteredSensors.forEach((sensor) => {
          newSet.delete(sensor.sensorId);
        });
        return newSet;
      });
    } else {
      // Select all filtered sensors
      setSelectedSensorIds((prev) => {
        const newSet = new Set(prev);
        filteredSensors.forEach((sensor) => {
          newSet.add(sensor.sensorId);
        });
        return newSet;
      });
    }
  };

  // Get selected sensors
  const selectedSensors = useMemo(() => {
    return processedSensors.filter((sensor) =>
      selectedSensorIds.has(sensor.sensorId)
    );
  }, [processedSensors, selectedSensorIds]);

  // Check if all filtered sensors are selected
  const allFilteredSelected =
    filteredSensors.length > 0 &&
    filteredSensors.every((sensor) => selectedSensorIds.has(sensor.sensorId));

  // Handle confirm
  const handleConfirm = () => {
    onConfirm(selectedSensors);
    // Optionally reset state on confirm
    // setSelectedSensorIds(new Set())
    // setLocationFilter("All Locations")
    // setSearchQuery("")
  };

  // Handle cancel
  const handleCancel = () => {
    onOpenChange(false);
    // Optionally reset state on cancel
    // setSelectedSensorIds(new Set())
    // setLocationFilter("All Locations")
    // setSearchQuery("")
  };

  // Generate consistent color for a string value
  const getColorForValue = (value: string): string => {
    // Generate a hash from the string
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
      hash = value.charCodeAt(i) + ((hash << 5) - hash);
    }

    // Predefined color palette (vibrant colors)
    const colors = [
      { bg: "bg-blue-500", text: "text-white" },
      { bg: "bg-purple-500", text: "text-white" },
      { bg: "bg-pink-500", text: "text-white" },
      { bg: "bg-indigo-500", text: "text-white" },
      { bg: "bg-teal-500", text: "text-white" },
      { bg: "bg-orange-500", text: "text-white" },
      { bg: "bg-cyan-500", text: "text-white" },
      { bg: "bg-emerald-500", text: "text-white" },
      { bg: "bg-rose-500", text: "text-white" },
      { bg: "bg-amber-500", text: "text-white" },
      { bg: "bg-violet-500", text: "text-white" },
      { bg: "bg-sky-500", text: "text-white" },
    ];

    // Use hash to select a color from the palette
    const colorIndex = Math.abs(hash) % colors.length;
    return colors[colorIndex].bg;
  };

  return (
    <TooltipProvider>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Select Sensors</DialogTitle>
            <DialogDescription>
              Choose sensors to add to your dashboard. Filter by location or
              search by sensor ID.
            </DialogDescription>
          </DialogHeader>

          {/* Filter Section */}
          <div className="space-y-4 py-4">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="flex-1 w-full sm:w-auto">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by Sensor ID, Type, Device, or IP Address..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>
                {activeFilterCount > 0 && (
                  <Badge variant="secondary" className="ml-auto">
                    {activeFilterCount} filter{activeFilterCount > 1 ? "s" : ""}{" "}
                    active
                  </Badge>
                )}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full sm:w-[200px]">
                  <Select
                    value={locationFilter}
                    onValueChange={setLocationFilter}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      {LOCATIONS.map((location) => (
                        <SelectItem key={location} value={location}>
                          {location}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="w-full sm:w-[200px]">
                  <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All Types">All Types</SelectItem>
                      {uniqueTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="w-full sm:w-[200px]">
                  <Select value={labelFilter} onValueChange={setLabelFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select label" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All Labels">All Labels</SelectItem>
                      {uniqueLabels.map((label) => (
                        <SelectItem key={label} value={label}>
                          {label.length > 30
                            ? `${label.substring(0, 30)}...`
                            : label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Select All */}
            {filteredSensors.length > 0 && (
              <div className="flex items-center space-x-2 pb-2 border-b">
                <Checkbox
                  id="select-all"
                  checked={allFilteredSelected}
                  onCheckedChange={handleSelectAll}
                />
                <label
                  htmlFor="select-all"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  Select All ({filteredSensors.length} sensors)
                </label>
              </div>
            )}
          </div>

          {/* Sensor List */}
          <div className="flex-1 overflow-y-auto min-h-0 border rounded-md">
            {filteredSensors.length === 0 ? (
              <div className="flex items-center justify-center h-32 text-muted-foreground">
                <p>No sensors found matching your filters.</p>
              </div>
            ) : (
              <div className="divide-y">
                {filteredSensors.map((sensor) => {
                  const isSelected = selectedSensorIds.has(sensor.sensorId);
                  return (
                    <div
                      key={sensor.sensorId}
                      className={cn(
                        "p-4 hover:bg-accent/50 transition-colors",
                        isSelected && "bg-accent/30"
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <div className="pt-1">
                          <Checkbox
                            id={sensor.sensorId}
                            checked={isSelected}
                            onCheckedChange={() =>
                              handleSensorToggle(sensor.sensorId)
                            }
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <label
                                  htmlFor={sensor.sensorId}
                                  className="text-sm font-semibold cursor-pointer truncate"
                                >
                                  {sensor.sensorId}
                                </label>
                                {sensor.deviceType && (
                                  <Badge
                                    className={cn(
                                      getColorForValue(sensor.deviceType),
                                      "text-white border-0"
                                    )}
                                  >
                                    {sensor.deviceType}
                                  </Badge>
                                )}
                                {sensor.sensorLabel && (
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Badge
                                        className={cn(
                                          getColorForValue(sensor.sensorLabel),
                                          "text-white border-0 max-w-[150px] truncate cursor-help"
                                        )}
                                      >
                                        {sensor.sensorLabel.length > 18
                                          ? `${sensor.sensorLabel.substring(
                                              0,
                                              18
                                            )}..`
                                          : sensor.sensorLabel}
                                      </Badge>
                                    </TooltipTrigger>
                                    {sensor.sensorLabel.length > 18 && (
                                      <TooltipContent>
                                        <p>{sensor.sensorLabel}</p>
                                      </TooltipContent>
                                    )}
                                  </Tooltip>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <span className="font-medium">Location:</span>
                                  {sensor.location}
                                </span>
                                {sensor.deviceLabel && (
                                  <span className="flex items-center gap-1">
                                    <span className="font-medium">Device:</span>
                                    {sensor.deviceLabel}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <DialogFooter className="flex-shrink-0 pt-4 border-t">
            <div className="flex items-center justify-between w-full">
              <div className="text-sm text-muted-foreground">
                {selectedSensors.length} sensor
                {selectedSensors.length !== 1 ? "s" : ""} selected
              </div>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button
                  onClick={handleConfirm}
                  disabled={selectedSensors.length === 0}
                >
                  Add Sensors
                </Button>
              </div>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  );
}
