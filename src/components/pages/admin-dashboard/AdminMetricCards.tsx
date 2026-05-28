import { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs";
import { DashboardStats } from "./types";


interface AdminMetricCardsProps {
  stats: DashboardStats;
}

export function AdminMetricCards({ stats }: AdminMetricCardsProps) {
  return (
    <Tabs value="total" className="w-full">
      <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto gap-2 bg-transparent p-0">
        <TabsTrigger
          value="total"
          className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
        >
          <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
            Total Orders
          </span>
          <span className="text-lg text-foreground leading-tight">
            {stats.totalOrders}
          </span>
        </TabsTrigger>
        <TabsTrigger
          value="new"
          className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
        >
          <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
            New Orders
          </span>
          <span className="text-lg text-foreground leading-tight">
            {stats.newOrders}
          </span>
        </TabsTrigger>
        <TabsTrigger
          value="return"
          className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
        >
          <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
            Return Orders
          </span>
          <span className="text-lg text-foreground leading-tight">
            {stats.returnOrders}
          </span>
        </TabsTrigger>
        <TabsTrigger
          value="supplier"
          className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
        >
          <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
            Supplier Returns
          </span>
          <span className="text-lg text-foreground leading-tight">
            {stats.supplierReturns}
          </span>
        </TabsTrigger>
        <TabsTrigger
          value="cancelled"
          className="flex flex-col items-start gap-1 px-3 py-2 h-auto data-[state=active]:bg-card dark:data-[state=active]:bg-card data-[state=active]:border-[#568EF5] data-[state=active]:ring-2 data-[state=active]:ring-[#568EF5]/20 data-[state=active]:shadow-lg border border-border/60 bg-card rounded-lg hover:shadow-md hover:border-border transition-all duration-200"
        >
          <span className="text-sm text-muted-foreground data-[state=active]:text-[#568EF5] font-medium leading-tight">
            Cancelled Orders
          </span>
          <span className="text-lg text-foreground leading-tight">
            {stats.cancelledOrders}
          </span>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
