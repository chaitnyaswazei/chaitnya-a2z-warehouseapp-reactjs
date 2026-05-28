#!/bin/bash

# Update AlertSupportFlow.tsx
sed -i '1s/import { useState }/import { useState, useEffect }/' "src/components/flows/alert/AlertSupportFlow.tsx"
sed -i '/import { UserRole } from/a\import { AsyncDataContainer } from "../../ui/async-data-container";\nimport { toAppError } from "../../../types/error";' "src/components/flows/alert/AlertSupportFlow.tsx"

# Update EmergencyAlertFlow.tsx
sed -i '1s/import { useState }/import { useState, useEffect }/' "src/components/flows/alert/EmergencyAlertFlow.tsx"
sed -i '/import { UserRole } from/a\import { AsyncDataContainer } from "../../ui/async-data-container";\nimport { toAppError } from "../../../types/error";' "src/components/flows/alert/EmergencyAlertFlow.tsx"

# Update EscalationManagementFlow.tsx
sed -i '1s/import { useState }/import { useState, useEffect }/' "src/components/flows/alert/EscalationManagementFlow.tsx"
sed -i '/import { UserRole } from/a\import { AsyncDataContainer } from "../../ui/async-data-container";\nimport { toAppError } from "../../../types/error";' "src/components/flows/alert/EscalationManagementFlow.tsx"

# Update ExceptionResolutionFlow.tsx
sed -i '1s/import { useState }/import { useState, useEffect }/' "src/components/flows/alert/ExceptionResolutionFlow.tsx"
sed -i '/import { UserRole } from/a\import { AsyncDataContainer } from "../../ui/async-data-container";\nimport { toAppError } from "../../../types/error";' "src/components/flows/alert/ExceptionResolutionFlow.tsx"

# Update NotificationFlow.tsx
sed -i '1s/import { useState }/import { useState, useEffect }/' "src/components/flows/alert/NotificationFlow.tsx"
sed -i '/import { UserRole } from/a\import { AsyncDataContainer } from "../../ui/async-data-container";\nimport { toAppError } from "../../../types/error";' "src/components/flows/alert/NotificationFlow.tsx"

# Update PicklistEquipmentAlertFlow.tsx
sed -i '1s/import { useState }/import { useState, useEffect }/' "src/components/flows/alert/PicklistEquipmentAlertFlow.tsx"
sed -i '/import { UserRole } from/a\import { AsyncDataContainer } from "../../ui/async-data-container";\nimport { toAppError } from "../../../types/error";' "src/components/flows/alert/PicklistEquipmentAlertFlow.tsx"

# Update ReportIssueFlow.tsx
sed -i '1s/import { useState }/import { useState, useEffect }/' "src/components/flows/alert/ReportIssueFlow.tsx"
sed -i '/import { UserRole } from/a\import { AsyncDataContainer } from "../../ui/async-data-container";\nimport { toAppError } from "../../../types/error";' "src/components/flows/alert/ReportIssueFlow.tsx"

# Update SLAEscalationFlow.tsx
sed -i '1s/import { useState }/import { useState, useEffect }/' "src/components/flows/alert/SLAEscalationFlow.tsx"
sed -i '/import { UserRole } from/a\import { AsyncDataContainer } from "../../ui/async-data-container";\nimport { toAppError } from "../../../types/error";' "src/components/flows/alert/SLAEscalationFlow.tsx"

echo "All files updated with imports!"
