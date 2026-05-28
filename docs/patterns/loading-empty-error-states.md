# Loading, Empty, and Error State Patterns

This document describes how to implement consistent loading, empty, and error states across the application using the Phase 6 infrastructure.

## Overview

The application provides several hooks and components for handling async operations:

### Components
- `AsyncDataContainer` - Unified wrapper for loading/empty/error states
- `EmptyState` - Consistent empty state display with presets
- `OfflineBanner` - Network status indicator (globally integrated)
- `UnsavedChangesDialog` - Prompts before losing unsaved work

### Hooks
- `useDataFetch` - Data fetching with caching and retry
- `useAsyncOperation` - Async operations with loading/error state
- `useNetworkStatus` - Network connectivity status
- `useUnsavedChanges` - Track and protect unsaved changes

## Quick Start Examples

### Example 1: Simple Data Loading with AsyncDataContainer

```tsx
import { useState, useEffect } from 'react';
import { AsyncDataContainer } from '@/components/ui/async-data-container';

function OrderListFlow() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await orderService.getOrders();
        setOrders(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <AsyncDataContainer
      isLoading={isLoading}
      isEmpty={orders.length === 0}
      error={error}
      skeletonType="list"
      skeletonCount={5}
      emptyState={{
        title: 'No orders found',
        description: 'There are no orders to display at this time.',
        action: {
          label: 'Create Order',
          onClick: () => navigate('/orders/new'),
        },
      }}
      onRetry={() => window.location.reload()}
    >
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </AsyncDataContainer>
  );
}
```

### Example 2: Using useDataFetch Hook

```tsx
import { useDataFetch } from '@/hooks/useDataFetch';
import { AsyncDataContainer } from '@/components/ui/async-data-container';

function InventoryMonitorFlow() {
  const {
    data: inventory,
    isLoading,
    isEmpty,
    error,
    refetch,
  } = useDataFetch(
    () => inventoryService.getInventory(),
    {
      initialData: [],
      onError: (err) => console.error('Failed to load inventory:', err),
    }
  );

  return (
    <AsyncDataContainer
      isLoading={isLoading}
      isEmpty={isEmpty}
      error={error}
      skeletonType="table"
      emptyState={{
        title: 'No inventory items',
        description: 'Add items to start tracking inventory.',
      }}
      onRetry={refetch}
    >
      <InventoryTable items={inventory || []} />
    </AsyncDataContainer>
  );
}
```

### Example 3: Async Operations with useAsyncOperation

```tsx
import { useAsyncOperation } from '@/hooks/useAsyncOperation';
import { Button } from '@/components/ui/button';

function OrderActionButton({ orderId }: { orderId: string }) {
  const { execute, isLoading, error } = useAsyncOperation({
    showErrorToast: true,
    onSuccess: () => {
      toast.success('Order processed successfully');
    },
  });

  const handleProcess = () => {
    execute(() => orderService.processOrder(orderId));
  };

  return (
    <Button onClick={handleProcess} disabled={isLoading}>
      {isLoading ? 'Processing...' : 'Process Order'}
    </Button>
  );
}
```

### Example 4: Empty State with Search Context

```tsx
import { EmptyState, emptyStatePresets } from '@/components/ui/empty-state';

function FilteredOrdersList({ orders, searchQuery }: Props) {
  if (orders.length === 0) {
    return searchQuery ? (
      <EmptyState
        {...emptyStatePresets.noResults}
        description={`No orders found matching "${searchQuery}"`}
        action={{
          label: 'Clear Search',
          onClick: () => setSearchQuery(''),
        }}
      />
    ) : (
      <EmptyState
        {...emptyStatePresets.noData}
        title="No orders yet"
        description="Orders will appear here once created."
      />
    );
  }

  return <OrderList orders={orders} />;
}
```

### Example 5: Network-Aware Operations

```tsx
import { useNetworkRequired } from '@/hooks/useNetworkStatus';

function SubmitOrderFlow() {
  const { executeIfOnline, canExecute, offlineMessage } = useNetworkRequired({
    offlineAction: 'warn',
    offlineMessage: 'Orders require an internet connection to submit.',
  });

  const handleSubmit = async () => {
    const result = await executeIfOnline(() => orderService.submit(order));
    if (result) {
      toast.success('Order submitted');
    }
  };

  return (
    <div>
      {offlineMessage && (
        <Alert variant="destructive">{offlineMessage}</Alert>
      )}
      <Button onClick={handleSubmit} disabled={!canExecute}>
        Submit Order
      </Button>
    </div>
  );
}
```

### Example 6: Unsaved Changes Protection

```tsx
import { useUnsavedChanges } from '@/hooks/useUnsavedChanges';
import { UnsavedChangesDialog } from '@/components/ui/unsaved-changes-dialog';

function OrderFormFlow() {
  const [formData, setFormData] = useState(initialData);
  const [showExitDialog, setShowExitDialog] = useState(false);

  const { hasUnsavedChanges, markAsSaved, markAsUnsaved } = useUnsavedChanges({
    enableBrowserWarning: true,
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    markAsUnsaved();
  };

  const handleSave = async () => {
    await saveOrder(formData);
    markAsSaved();
  };

  const handleBack = () => {
    if (hasUnsavedChanges) {
      setShowExitDialog(true);
    } else {
      onBack();
    }
  };

  return (
    <>
      <OrderForm data={formData} onChange={handleChange} />

      <UnsavedChangesDialog
        open={showExitDialog}
        onOpenChange={setShowExitDialog}
        onSave={handleSave}
        onDiscard={onBack}
      />
    </>
  );
}
```

## Skeleton Types

The `AsyncDataContainer` supports these skeleton types:

| Type | Use Case |
|------|----------|
| `list` | Vertical list of items |
| `table` | Tabular data |
| `grid` | Card grid layouts |
| `card` | Single card content |
| `form` | Form fields |
| `custom` | Custom skeleton via children |

## Empty State Presets

Available presets from `emptyStatePresets`:

| Preset | Use Case |
|--------|----------|
| `noData` | Generic "no data" state |
| `noResults` | Search returned no results |
| `noItems` | Empty list/collection |
| `error` | Error state with retry |
| `noFile` | No file selected |

## Best Practices

1. **Always show loading states** - Even for fast operations, show a loading indicator
2. **Handle empty states contextually** - Differentiate between "no data" and "no search results"
3. **Make errors actionable** - Provide retry buttons or clear next steps
4. **Protect unsaved work** - Use `useUnsavedChanges` for forms
5. **Consider offline scenarios** - Use `useNetworkRequired` for critical operations
6. **Use consistent skeleton types** - Match skeleton to content type

## Migration Checklist

When updating existing flows:

- [ ] Replace manual loading spinners with `AsyncDataContainer`
- [ ] Add empty state handling for lists and tables
- [ ] Wrap async operations with `useAsyncOperation`
- [ ] Add unsaved changes protection to forms
- [ ] Consider network-aware operations for critical actions
- [ ] Test all states: loading, empty, error, success
