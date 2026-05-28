import { useState, useEffect } from "react";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { ArrowRight, RefreshCw } from "lucide-react";
import { ConfigSection } from "../constants/systemConfigData";
import { getStatusColor, getStatusIcon, getCategoryColor, formatLastModified } from "../utils/systemConfigUtils";
import { AsyncDataContainer } from "../../ui/async-data-container";

interface ConfigSectionsOverviewProps {
  configSections: ConfigSection[];
  onSectionSelect: (sectionId: string) => void;
}

export function ConfigSectionsOverview({ configSections, onSectionSelect }: ConfigSectionsOverviewProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AsyncDataContainer isLoading={isLoading}>
    <div className="space-y-6 w-full">
      {/* Configuration Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {configSections.map((section) => (
          <Card 
            key={section.id} 
            className={`hover:shadow-md transition-all duration-200 cursor-pointer border border-border ${getCategoryColor(section.category)}`}
            onClick={() => onSectionSelect(section.id)}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1 min-w-0">
                  <div className="p-3 bg-card rounded-lg shadow-sm flex-shrink-0">
                    {section.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h4 className="font-medium text-foreground text-left">{section.name}</h4>
                      <Badge variant="outline" className={getStatusColor(section.status)}>
                        <span className="mr-1">{getStatusIcon(section.status)}</span>
                        {section.status.charAt(0).toUpperCase() + section.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 text-left">{section.description}</p>
                    <div className="text-xs text-muted-foreground text-left">
                      <p>Modified {formatLastModified(section.lastModified)}</p>
                      <p>by {section.modifiedBy}</p>
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground ml-4 flex-shrink-0" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="border border-border shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="text-left">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="sm" className="bg-card hover:bg-muted">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh All Settings
            </Button>
            <Button variant="outline" size="sm" className="bg-card hover:bg-muted">
              Export Configuration
            </Button>
            <Button variant="outline" size="sm" className="bg-card hover:bg-muted">
              Import Configuration
            </Button>
            <Button variant="outline" size="sm" className="bg-card hover:bg-muted">
              Reset to Defaults
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
    </AsyncDataContainer>
  );
}
