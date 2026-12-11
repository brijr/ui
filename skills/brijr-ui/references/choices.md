# Choosing parts

Choose according to what the person is doing. Check local props before writing JSX.

| Task | Start with | Boundary |
| --- | --- | --- |
| Navigate | Link | For a button-shaped destination use Button with an anchor via render. |
| Commit an edit | Button inside a form | Set type="submit". Give the single primary action the default variant. |
| Apply a preference immediately | Switch | Keep its label stable. Use Checkbox for choices committed on submit. |
| Choose one of a few options | RadioGroup | SegmentedControl fits short peer views. Tabs owns separate panels. |
| Choose from a fixed list | Select | Combobox for type-to-filter, Autocomplete for suggested free text. |
| Act on an object | DropdownMenu | Command searches actions. A form belongs in a Popover or Dialog. |
| Edit one record | Dialog | Sheet keeps context beside a larger inspector. Drawer suits a draggable mobile surface. |
| Remove something | Undo via toast if reversible | AlertDialog for consequential changes that cannot be reversed. |
| Browse records | Table | Tree for hierarchy with arrow navigation. Use a plain list for independent links. |
| Read generated content | Message inside Conversation | Supply text and status. Keep parsing in the app and let Message announce completion once. |
| Publish long-form content | Prose | Keep controls and navigation outside the prose wrapper. |

## Two compositions to test

**A selectable table.** Keep stable row IDs. Put a CheckboxGroup around Table with the visible IDs in `allValues` and the selected IDs in `value`. Give the header Checkbox `parent`, a name such as “Select visible payments” and no value. Give each row Checkbox its ID and an accessible name that identifies the record. Sort numeric amounts before formatting, keep the sort icon before the amount label and put `aria-sort` on TableHead. Leave cell padding to the kit. For an end-aligned column, use a plain `div` with `text-end tabular-nums` inside a cell. Match header and total to that edge. Keep selection while sorting. Clear it when a filter changes the row set. Test the mixed state, zero matches and a result of one.

**An edit with a retry.** Use a controlled Dialog. Keep the header and footer outside DialogBody. Connect a footer action to the form with one ID from `useId()`.

```tsx
<DialogBody>
  <form id={formId} onSubmit={save}>
    <Field name="street">
      <FieldLabel>Street address</FieldLabel>
      <Input defaultValue={address.street} required />
    </Field>
  </form>
  {error && <p role="alert">{error}</p>}
</DialogBody>
<DialogFooter>
  <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
  <Button type="submit" form={formId} disabled={saving} focusableWhenDisabled>
    {error ? "Retry save" : "Save address"}
  </Button>
</DialogFooter>
```

Prevent a duplicate submit in the form handler. Keep the form mounted on failure, announce the error once and retry with the current values. Close on success and check that focus returns to the trigger. Put an immediate preference outside the form. To separate it from the edit, put `border-t pt-6` on a plain wrapper around Field.

## Reference routes

- /screens/settings — editable identity and immediate preferences
- /screens/files — compact browsing and image inspection
- /screens/agent — tool activity, output and follow-up prompts
- /screens/records — filtering, selection and export
- /screens/product — live print editor with sliders and JPEG export
- /screens/article — long-form type, media and captions
