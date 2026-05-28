# Unified Popup System Documentation

## Overview

The A2Z POS Warehouse Management System uses a comprehensive unified popup system that provides consistent, responsive, and accessible dialog interfaces across the entire application.

## Key Components

### 1. UnifiedDialog
The base dialog component that provides the foundation for all popup interfaces.

**Features:**
- Fixed header and footer with scrollable content
- Responsive sizing with no horizontal scroll
- Loading, success, and error states
- Consistent button styling with design tokens
- Accessibility support

### 2. UnifiedFormDialog
Specialized component for form-based dialogs with comprehensive validation.

**Features:**
- Multi-section form support
- Field-level and form-level validation
- Multiple input types (text, select, checkbox, etc.)
- Custom validation functions
- Responsive grid layout

## Design System Integration

### Colors & Styling
All dialogs use the design system tokens defined in `globals.css`:

```css
/* Primary buttons use the gradient */
.primary-button {
  background: linear-gradient(to right, #568EF5, #4B36BF);
}

/* Status colors */
--color-success: var(--color-chart-2);
--color-error: var(--destructive);
--color-warning: var(--color-chart-4);
```

### Responsive Sizing
The system provides six standardized sizes:

- **sm**: 400px - Simple confirmations
- **md**: 500px - Basic forms  
- **lg**: 800px - Detailed forms
- **xl**: 1000px - Complex forms
- **2xl**: 1400px - Data-heavy interfaces
- **full**: 95vw - Comprehensive flows

## Usage Patterns

### 1. Basic Dialog
```tsx
import { UnifiedDialog } from "../ui/unified-dialog";

<UnifiedDialog
  open={isOpen}
  onOpenChange={setIsOpen}
  title="Dialog Title"
  description="Dialog description"
  size="lg"
  primaryAction={{
    label: "Save",
    onClick: handleSave
  }}
  secondaryAction={{
    label: "Cancel", 
    onClick: handleCancel
  }}
>
  {/* Dialog content */}
</UnifiedDialog>
```

### 2. Form Dialog
```tsx
import { UnifiedFormDialog } from "../ui/unified-form-dialog";

const formSections = [
  {
    id: "basic-info",
    title: "Basic Information",
    fields: [
      {
        id: "name",
        label: "Name",
        type: "text",
        required: true
      }
    ]
  }
];

<UnifiedFormDialog
  open={isOpen}
  onOpenChange={setIsOpen}
  title="Form Dialog"
  sections={formSections}
  onSubmit={handleSubmit}
/>
```

### 3. Detail View Dialog
```tsx
<UnifiedDialog
  open={isOpen}
  onOpenChange={setIsOpen}
  title="Device Details"
  size="2xl"
  hideFooter={true}
  headerActions={
    <Button variant="outline" size="sm">
      <Edit className="w-4 h-4 mr-1" />
      Edit
    </Button>
  }
>
  {/* Detailed content with tabs */}
</UnifiedDialog>
```

## State Management

### Dialog States
All dialogs support standardized states:

- **idle**: Normal operation
- **loading**: Operation in progress  
- **success**: Operation completed successfully
- **error**: Error occurred

```tsx
const [dialogState, setDialogState] = useState<"idle" | "loading" | "success" | "error">("idle");

<UnifiedDialog
  state={dialogState}
  errorMessage="Something went wrong"
  successMessage="Operation completed"
>
```

### Form Validation
The form dialog provides comprehensive validation:

```tsx
const customValidation = (data: Record<string, any>) => {
  const errors: Record<string, string> = {};
  
  if (data.field1 && data.field2 && data.field1 > data.field2) {
    errors.field2 = "Field 2 must be greater than Field 1";
  }
  
  return Object.keys(errors).length > 0 ? errors : null;
};
```

## Layout Structure

### Fixed Header
- Title and description
- Status badges  
- Action buttons (edit, share, etc.)
- State indicators (loading, error, success)

### Scrollable Content
- Main dialog content
- Automatic vertical scrolling
- No horizontal scroll
- Consistent padding

### Fixed Footer  
- Primary and secondary actions
- Additional footer content
- Error summaries for forms
- Consistent button positioning

## Accessibility Features

### Keyboard Navigation
- Tab order through form fields
- Escape key to close dialog  
- Enter key to submit forms
- Arrow keys for radio groups

### Screen Reader Support
- Proper ARIA labels
- Descriptive dialog titles
- Form field associations
- Error announcements

### Visual Accessibility
- High contrast error states
- Clear focus indicators
- Sufficient color contrast
- Loading state indicators

## Best Practices

### Content Organization
1. **Logical Grouping**: Use form sections to organize related fields
2. **Progressive Disclosure**: Use collapsible sections for advanced options
3. **Clear Hierarchy**: Use proper heading levels and consistent spacing

### User Experience
1. **Consistent Actions**: Use standard labels (Save/Cancel, Create/Cancel)
2. **Clear Feedback**: Show loading, success, and error states
3. **Escape Routes**: Always provide a way to cancel/close
4. **Validation**: Provide immediate feedback on form errors

### Performance
1. **Lazy Loading**: Only render dialog content when open
2. **State Cleanup**: Reset form state when dialog closes
3. **Memory Management**: Avoid memory leaks in form handlers

## Examples

### Confirmation Dialog
```tsx
<UnifiedDialog
  open={confirmOpen}
  onOpenChange={setConfirmOpen}
  title="Confirm Action"
  description="Are you sure you want to delete this item?"
  size="sm"
  primaryAction={{
    label: "Delete",
    onClick: handleDelete,
    variant: "destructive"
  }}
  secondaryAction={{
    label: "Cancel",
    onClick: () => setConfirmOpen(false)
  }}
>
  <p>This action cannot be undone.</p>
</UnifiedDialog>
```

### Loading Dialog
```tsx
<UnifiedDialog
  open={processingOpen}
  onOpenChange={setProcessingOpen}
  title="Processing Request"
  state="loading"
  progress={progressValue}
  hideFooter={true}
>
  <p>Please wait while we process your request...</p>
</UnifiedDialog>
```

### Complex Form Dialog
```tsx
const deviceSections = [
  {
    id: "basic",
    title: "Basic Information", 
    fields: [
      {
        id: "deviceType",
        label: "Device Type",
        type: "select",
        required: true,
        options: deviceTypeOptions,
        width: "half"
      },
      {
        id: "serialNumber", 
        label: "Serial Number",
        type: "text",
        required: true,
        validation: validateSerialNumber,
        width: "half"
      }
    ]
  },
  {
    id: "advanced",
    title: "Advanced Settings",
    collapsible: true,
    defaultExpanded: false,
    fields: [
      {
        id: "notes",
        label: "Notes", 
        type: "textarea",
        placeholder: "Additional notes..."
      }
    ]
  }
];

<UnifiedFormDialog
  open={formOpen}
  onOpenChange={setFormOpen}
  title="Add Device"
  sections={deviceSections}
  onSubmit={handleSubmit}
  customValidation={validateDevice}
  size="xl"
/>
```

## Migration Guide

### Converting Existing Dialogs

1. **Replace Dialog Component**:
   - Remove custom dialog implementations
   - Use UnifiedDialog or UnifiedFormDialog
   - Move actions to props instead of footer content

2. **Update State Management**:
   - Implement loading/success/error states
   - Use provided validation for forms
   - Handle cleanup on close

3. **Apply Design Tokens**:
   - Remove custom colors
   - Use standard button variants
   - Apply consistent spacing

### Common Patterns

- **Confirmation**: Use `size="sm"` with primary/secondary actions
- **Forms**: Use UnifiedFormDialog with sections and validation  
- **Details**: Use `size="lg"` or `size="2xl"` with tabs
- **Full Screen**: Use `size="full"` for comprehensive flows

This unified system ensures consistent user experience, accessibility compliance, and maintainable code across the entire warehouse management application.