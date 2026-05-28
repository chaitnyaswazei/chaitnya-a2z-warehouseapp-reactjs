const fs = require('fs');
const path = require('path');

const files = [
  'AlertResolutionFlow.tsx',
  'AlertSupportFlow.tsx',
  'EmergencyAlertFlow.tsx',
  'EscalationManagementFlow.tsx',
  'ExceptionResolutionFlow.tsx',
  'NotificationFlow.tsx',
  'PicklistEquipmentAlertFlow.tsx',
  'ReportIssueFlow.tsx',
  'SLAEscalationFlow.tsx'
];

const basePath = path.join(__dirname, '..', 'src', 'components', 'flows', 'alert');

files.forEach(fileName => {
  const filePath = path.join(basePath, fileName);

  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${fileName}`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');

  // Add imports if not present
  if (!content.includes('import { AsyncDataContainer }')) {
    content = content.replace(
      /import { useState(.*?) } from "react";/,
      `import { useState$1, useEffect } from "react";`
    );

    // Find the last import and add AsyncDataContainer after it
    const lastImportIndex = content.lastIndexOf('import');
    const nextLineAfterImport = content.indexOf('\n', lastImportIndex);
    const beforeImport = content.substring(0, nextLineAfterImport + 1);
    const afterImport = content.substring(nextLineAfterImport + 1);

    content = beforeImport +
      `import { AsyncDataContainer } from "../../ui/async-data-container";\n` +
      `import { toAppError } from "../../../types/error";\n` +
      afterImport;
  }

  // Add state variables if not present
  if (!content.includes('const [isLoading, setIsLoading]')) {
    // Find the component function
    const componentMatch = content.match(/export function \w+Flow\([^)]+\) \{/);
    if (componentMatch) {
      const componentStart = componentMatch.index + componentMatch[0].length;

      // Find the first useState after the component start
      const firstUseStateIndex = content.indexOf('const [', componentStart);
      if (firstUseStateIndex !== -1) {
        const beforeState = content.substring(0, firstUseStateIndex);
        const afterState = content.substring(firstUseStateIndex);

        content = beforeState +
          `const [isLoading, setIsLoading] = useState(true);\n  ` +
          `const [error, setError] = useState<Error | null>(null);\n\n  ` +
          `useEffect(() => {\n    ` +
          `const timer = setTimeout(() => setIsLoading(false), 800);\n    ` +
          `return () => clearTimeout(timer);\n  ` +
          `}, []);\n\n  ` +
          afterState;
      }
    }
  }

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated: ${fileName}`);
});

console.log('All files updated successfully!');
