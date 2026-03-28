const fs = require('fs');

const files = [
  'client/src/pages/Learning.tsx',
  'client/src/pages/Tasks.tsx',
  'client/src/pages/storehead/DeliveryTaskForm.tsx',
  'client/src/pages/driver/Tasks.tsx',
  'client/src/pages/admin/master/UserTab.tsx',
  'client/src/pages/admin/master/StoreTab.tsx',
  'client/src/pages/admin/master/ProductTab.tsx'
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  // Revert all incorrect \${ variables back to ${
  content = content.replace(/\\\$\{/g, '${');
  fs.writeFileSync(file, content);
}
