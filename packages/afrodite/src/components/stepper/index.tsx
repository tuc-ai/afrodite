import { StepperBody } from './atoms/body/body.tsx'
import { StepperCircle } from './atoms/circle/circle.tsx'
import { StepperConnector } from './atoms/connector/connector.tsx'
import { StepperRoot } from './atoms/root/root.tsx'
import { StepperStatus } from './atoms/status/status.tsx'
import { StepperStep } from './atoms/step/step.tsx'
import { StepperTitle } from './atoms/title/title.tsx'

export const Stepper = {
  Root: StepperRoot,
  Step: StepperStep,
  Connector: StepperConnector,
  Circle: StepperCircle,
  Body: StepperBody,
  Title: StepperTitle,
  Status: StepperStatus,
}

export type { StepperStepStatus } from './atoms/step/step.tsx'
