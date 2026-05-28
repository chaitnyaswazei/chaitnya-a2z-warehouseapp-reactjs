import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs";
import { MetricData } from "./types";

interface MetricsCardsProps {
  metrics: MetricData[];
  selectedMetric: string | null;
  onMetricClick: (filterKey: string) => void;
}

export function MetricsCards({ metrics, selectedMetric, onMetricClick }: MetricsCardsProps) {
  return (
    <Tabs value={selectedMetric || "in-progress"} onValueChange={onMetricClick} className="w-full">
      <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto gap-2 bg-transparent p-0">
        {metrics.map((metric, index) => (
          <TabsTrigger
            key={index}
            value={metric.filterKey}
            className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
          >
            <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
              {metric.title}
            </span>
            <span className="text-lg text-foreground leading-tight">
              {metric.value}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
