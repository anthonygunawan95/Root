import React from 'react'
import {
  Controller,
  FieldPath,
  FieldValues,
  useFormContext,
} from 'react-hook-form'
import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '@setia/ui'
import { classNames } from '@setia/ui'
import { SimpleEditor } from './tiptap-templates/simple/simple-editor'
import { JSONContent } from '@tiptap/react'

export type TiptapSimpleEditorFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName
  form: any
  label?: string
  labelClassname?: string
  description?: string
  descriptionClassName?: string
  required?: boolean
  disabled?: boolean
  placeholder?: string
  hasValueChangedFeedback?: boolean
  editorClassName?: string
}

export function TiptapSimpleEditorField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  form,
  labelClassname,
  description,
  descriptionClassName,
  required,
  disabled,
  placeholder,
  hasValueChangedFeedback,
  editorClassName,
}: TiptapSimpleEditorFieldProps<TFieldValues, TName>) {
  const ctx = useFormContext<TFieldValues>()

  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState }) => (
        <FormItem>
          {label && (
            <FormLabel className={labelClassname}>
              {label}
              {/* {required && <RequiredLabel className="ml-1" />} */}
            </FormLabel>
          )}

          <FormControl>
            <div
              className={classNames(
                'rounded border',
                hasValueChangedFeedback && fieldState.isDirty && 'bg-warning/10'
              )}
            >
              <SimpleEditor
                value={
                  (field.value as JSONContent | string | null) ?? '<p></p>'
                }
                onChange={(json) => field.onChange(json)}
                onBlur={() => field.onBlur()}
                disabled={form.formState.isSubmitting || disabled}
                placeholder={placeholder}
                className={editorClassName}
              />
            </div>
          </FormControl>

          {description && (
            <FormDescription className={descriptionClassName}>
              {description}
            </FormDescription>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
