'use client'

import type { FC, ReactNode } from 'react'
import { cn } from '../../../../cn.ts'
import { Search } from '../../../icon/index.tsx'
import { Popover } from '../../../popover/index.tsx'
import { inputVariants } from '../../../text-field/index.tsx'
import { useCombobox } from '../../hooks/context.combobox.hook.tsx'
import { tags } from '../../props.ts'
import { ComboboxOptionItem } from '../option/option.tsx'

export type ComboboxListProps = {
  className?: string
  /** A muted line under the options (e.g. "20 of 43"): not an option, so arrows and the listbox skip it. */
  footer?: ReactNode
}

const ListSearch: FC = () => {
  const {
    inputRef,
    listId,
    open,
    query,
    onInputChange,
    onKeyDown,
    activeOptionId,
    labels,
    placeholder,
    label,
  } = useCombobox()
  const search = labels.search ?? placeholder

  return (
    <div className="relative">
      <Search
        aria-hidden="true"
        className="-translate-y-1/2 pointer-events-none absolute top-1/2 left-2.5 size-4 text-content-muted"
      />
      <input
        ref={inputRef}
        type="search"
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={activeOptionId}
        aria-label={search ?? label}
        placeholder={search}
        value={query}
        onChange={onInputChange}
        onKeyDown={onKeyDown}
        data-tag={tags.search}
        className={cn(inputVariants({ density: 'compact' }), 'pl-8 text-sm')}
      />
    </div>
  )
}

/**
 * A lista (`role="listbox"`) num painel ancorado ao campo, na largura dele. O
 * estado da busca (buscando, nada encontrado, erro) é um `role="status"` fora
 * do listbox - leitor de tela anuncia sem virar opção. The listbox scrolls past about 5 two-line rows.
 * Em `trigger="select"` o painel ganha a busca no topo e tem `min-w-96` de piso.
 */
export const ComboboxList: FC<ComboboxListProps> = ({ className, footer }) => {
  const {
    open,
    close,
    anchorRef,
    panelWidth,
    listId,
    labelId,
    visible,
    loading,
    searchError,
    belowMinQuery,
    labels,
    multiple,
    trigger,
  } = useCombobox()
  const panelSearch = trigger === 'select'
  const status = loading
    ? labels.loading
    : searchError
      ? labels.error
      : belowMinQuery
        ? labels.minQuery
        : visible.length
          ? null
          : labels.empty

  return (
    <Popover.Anchored
      open={open}
      anchorRef={anchorRef}
      onDismiss={close}
      style={{ width: panelWidth }}
      className={cn(
        panelSearch ? 'flex min-w-96 flex-col gap-2 p-2' : 'rounded-lg border-border-strong p-1',
        className,
      )}
    >
      {panelSearch ? <ListSearch /> : null}
      <div
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        aria-multiselectable={multiple || undefined}
        aria-busy={loading || undefined}
        data-tag={tags.list}
        tabIndex={-1}
        className="flex max-h-72 flex-col overflow-y-auto overscroll-contain"
      >
        {visible.map((option, index) => (
          <ComboboxOptionItem key={option.value} option={option} index={index} />
        ))}
      </div>
      {status ? (
        <p
          role="status"
          data-tag={tags.status}
          className={cn('px-3 py-2.5 text-sm', searchError ? 'text-danger' : 'text-content-muted')}
        >
          {status}
        </p>
      ) : null}
      {footer && !status ? (
        <p data-tag={tags.footer} className="px-3 py-2 text-content-muted text-xs">
          {footer}
        </p>
      ) : null}
    </Popover.Anchored>
  )
}
