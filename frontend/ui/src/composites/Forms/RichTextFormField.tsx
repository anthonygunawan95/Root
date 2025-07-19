import React from 'react'
import {
  Controller,
  FieldPath,
  FieldValues,
  useFormContext,
} from 'react-hook-form'
import { EditorContent, useEditor } from '@tiptap/react'

import {
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from '../../primitives'

import Document from '@tiptap/extension-document'
import Paragraph from '@tiptap/extension-paragraph'
import Text from '@tiptap/extension-text'
import { classNames } from '../../utility'
import RequiredLabel from './RequiredLabel'
import Placeholder from '@tiptap/extension-placeholder'

export type RichTextFormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName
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

export function RichTextFormField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  name,
  label,
  labelClassname,
  description,
  descriptionClassName,
  required,
  disabled,
  hasValueChangedFeedback,
  editorClassName,
  placeholder,
}: RichTextFormFieldProps<TFieldValues, TName>) {
  const ctx = useFormContext<TFieldValues>()

  return (
    <Controller
      name={name}
      control={ctx.control}
      render={({ field, fieldState }) => {
        const editor = useEditor({
          extensions: [
            Document,
            Paragraph,
            Text,
            Placeholder.configure({
              placeholder: placeholder || 'Write something...', // fallback placeholder
            }),
          ],
          content: field.value || '<p></p>',
          editable: !ctx.formState.isSubmitting && !disabled,
          onUpdate({ editor }) {
            field.onChange(editor.getJSON())
          },
        })

        return (
          <FormItem>
            {label && (
              <FormLabel className={labelClassname}>
                {label}
                {required && <RequiredLabel className="ml-1" />}
              </FormLabel>
            )}
            <FormControl>
              <div
                className={classNames(
                  'border p-2 rounded min-h-[120px]',
                  hasValueChangedFeedback && fieldState.isDirty && 'bg-warning'
                )}
              >
                <EditorContent editor={editor} className={editorClassName} />
              </div>
            </FormControl>
            {description && (
              <FormDescription className={descriptionClassName}>
                {description}
              </FormDescription>
            )}
            <FormMessage />
          </FormItem>
        )
      }}
    />
  )
}
