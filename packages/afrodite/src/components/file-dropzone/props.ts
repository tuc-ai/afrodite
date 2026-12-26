/** Marcas (`data-tag`) de cada átomo — gancho estável para teste e depuração. */
export const tags = {
  root: 'file-dropzone:root',
  zone: 'file-dropzone:zone',
  icon: 'file-dropzone:icon',
  instruction: 'file-dropzone:instruction',
  hint: 'file-dropzone:hint',
  input: 'file-dropzone:input',
  error: 'file-dropzone:error',
  file: {
    root: 'file-dropzone:file:root',
    icon: 'file-dropzone:file:icon',
    name: 'file-dropzone:file:name',
    size: 'file-dropzone:file:size',
    remove: 'file-dropzone:file:remove',
  },
} as const
