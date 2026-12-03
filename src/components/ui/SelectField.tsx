'use client'

import * as Select from '@radix-ui/react-select'
import { useId } from 'react'
import styles from './SelectField.module.css'

type SelectOption<Value extends string> = {
  value: Value
  label: string
}

type Props<Value extends string> = {
  label: string
  value: Value
  options: readonly SelectOption<Value>[]
  onValueChange: (value: Value) => void
}

// Radix reserves the empty string for its placeholder.
const optionKey = (value: string) => `option:${value}`

export function SelectField<Value extends string>({ label, value, options, onValueChange }: Props<Value>) {
  const id = useId()
  const selected = options.find((option) => option.value === value)

  function selectOption(key: string) {
    const option = options.find(({ value }) => optionKey(value) === key)
    if (option) onValueChange(option.value)
  }

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id} id={`${id}-label`}>{label}</label>
      <Select.Root value={optionKey(value)} onValueChange={selectOption}>
        <Select.Trigger id={id} aria-labelledby={`${id}-label`} className={styles.trigger}>
          <span className={styles.value}><Select.Value>{selected?.label}</Select.Value></span>
          <Select.Icon asChild><span className={styles.chevron} /></Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content className={styles.content} position="popper" sideOffset={4} align="start">
            <Select.ScrollUpButton className={styles.scrollButton}>
              <span className={styles.chevron} data-direction="up" aria-hidden="true" />
            </Select.ScrollUpButton>
            <Select.Viewport className={styles.options}>
              {options.map((option) => (
                <Select.Item className={styles.option} value={optionKey(option.value)} key={option.value}>
                  <Select.ItemText>{option.label}</Select.ItemText>
                  <Select.ItemIndicator className={styles.check} aria-hidden="true" />
                </Select.Item>
              ))}
            </Select.Viewport>
            <Select.ScrollDownButton className={styles.scrollButton}>
              <span className={styles.chevron} aria-hidden="true" />
            </Select.ScrollDownButton>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}
