const workflow = require('../workflows/recruitment-workflow.json');

function runWorkflow(workflow) {
  console.log(`Trigger received: ${workflow.trigger}`);

  workflow.steps.forEach((step, index) => {
    console.log(`[${index + 1}] Executing: ${step.step} (${step.type})`);
  });

  console.log("Workflow execution completed.");
}

runWorkflow(workflow);
