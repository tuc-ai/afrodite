import { DatePickerApply } from './atoms/apply/apply.tsx'
import { DatePickerClear } from './atoms/clear/clear.tsx'
import { DatePickerFooter } from './atoms/footer/footer.tsx'
import { DatePickerLabel } from './atoms/label/label.tsx'
import { DatePickerMonth } from './atoms/month/month.tsx'
import { DatePickerMonths } from './atoms/months/months.tsx'
import { DatePickerNavMonths } from './atoms/nav/months.tsx'
import { DatePickerNavNext } from './atoms/nav/next.tsx'
import { DatePickerNavPrevious } from './atoms/nav/previous.tsx'
import { DatePickerNavRoot } from './atoms/nav/root.tsx'
import { DatePickerPanel } from './atoms/panel/panel.tsx'
import { DatePickerRoot } from './atoms/root/root.tsx'
import { DatePickerTime } from './atoms/time/time.tsx'
import { DatePickerTrigger } from './atoms/trigger/trigger.tsx'

export const DatePicker = {
  Root: DatePickerRoot,
  Label: DatePickerLabel,
  Trigger: DatePickerTrigger,
  Panel: DatePickerPanel,
  Nav: {
    Root: DatePickerNavRoot,
    Previous: DatePickerNavPrevious,
    Next: DatePickerNavNext,
    Months: DatePickerNavMonths,
  },
  Months: DatePickerMonths,
  Month: DatePickerMonth,
  Time: DatePickerTime,
  Footer: DatePickerFooter,
  Clear: DatePickerClear,
  Apply: DatePickerApply,
}

export type { DatePickerMonthProps } from './atoms/month/month.tsx'
export type { DatePickerLabels, DatePickerRootProps as DatePickerProps } from './atoms/root/root.tsx'
export type { DateRange } from './date-picker.calendar.ts'
export {
  buildCells,
  formatDate,
  formatDateTime,
  isSameDay,
  monthLabel,
  startOfDay,
  weekdayNames,
} from './date-picker.calendar.ts'
export { useDatePicker } from './hooks/context.date-picker.hook.tsx'
