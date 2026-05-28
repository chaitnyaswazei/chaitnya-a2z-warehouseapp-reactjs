import { useState } from "react";
import { UserRole } from "../../../App";
import { mockConfigSections, mockConfigSettings } from "../constants/systemConfigData";
import { ConfigSectionsOverview } from "../components/ConfigSectionsOverview";
import { ConfigurationEditor } from "../components/ConfigurationEditor";

interface SystemConfigurationFlowProps {
  onClose: () => void;
  onBack: () => void;
  currentRole: UserRole;
}

export function SystemConfigurationFlow({ onClose, onBack, currentRole }: SystemConfigurationFlowProps) {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [configSections] = useState(mockConfigSections);
  const [configSettings] = useState(mockConfigSettings);

  const handleSectionSelect = (sectionId: string) => {
    setSelectedSection(sectionId);
  };

  const handleSaveSettings = (sectionId: string, values: Record<string, any>) => {
    // In a real app, this would make an API call to save the settings
    console.log(`Saving settings for section ${sectionId}:`, values);
    
    // Show success message
    alert(`Settings for ${configSections.find(s => s.id === sectionId)?.name} have been saved successfully!`);
    
    // Return to sections overview
    setSelectedSection(null);
  };

  const selectedSectionData = selectedSection ? configSections.find(s => s.id === selectedSection) : null;
  const selectedSectionSettings = selectedSection ? configSettings[selectedSection] || [] : [];

  return (
    <div className="w-full">
      {selectedSection && selectedSectionData ? (
        <ConfigurationEditor
          sectionName={selectedSectionData.name}
          settings={selectedSectionSettings}
          sectionId={selectedSection}
          onBack={() => setSelectedSection(null)}
          onSave={handleSaveSettings}
        />
      ) : (
        <ConfigSectionsOverview
          configSections={configSections}
          onSectionSelect={handleSectionSelect}
        />
      )}
    </div>
  );
}
