import { FileDropzoneError } from './atoms/error/error.tsx'
import { FileDropzoneFileIcon } from './atoms/file/icon.tsx'
import { FileDropzoneFileName } from './atoms/file/name.tsx'
import { FileDropzoneFileRemove } from './atoms/file/remove.tsx'
import { FileDropzoneFileRoot } from './atoms/file/root.tsx'
import { FileDropzoneFileSize } from './atoms/file/size.tsx'
import { FileDropzoneHint } from './atoms/hint/hint.tsx'
import { FileDropzoneIcon } from './atoms/icon/icon.tsx'
import { FileDropzoneInput } from './atoms/input/input.tsx'
import { FileDropzoneInstruction } from './atoms/instruction/instruction.tsx'
import { FileDropzoneRoot } from './atoms/root/root.tsx'
import { FileDropzoneZone } from './atoms/zone/zone.tsx'

export const FileDropzone = {
  Root: FileDropzoneRoot,
  Zone: FileDropzoneZone,
  Icon: FileDropzoneIcon,
  Instruction: FileDropzoneInstruction,
  Hint: FileDropzoneHint,
  Input: FileDropzoneInput,
  Error: FileDropzoneError,
  File: {
    Root: FileDropzoneFileRoot,
    Icon: FileDropzoneFileIcon,
    Name: FileDropzoneFileName,
    Size: FileDropzoneFileSize,
    Remove: FileDropzoneFileRemove,
  },
}

export type { FileDropzoneRootProps as FileDropzoneProps, FileDropzoneRootProps } from './atoms/root/root.tsx'
export { useFileDropzone } from './hooks/context.file-dropzone.hook.tsx'
export type { FileDropzoneLabels } from './hooks/state.file-dropzone.hook.ts'
