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
| Inspect one item | Listbox | Use automatic selection for a fast preview. Put actions outside the options and key notes by ID. Check selected metadata contrast and focus after the last item leaves. |
| Act on a batch | Table and Checkbox | Compute totals, confirmation text and committed changes from one visible set of IDs. Keep selections through sort and reset when the scope changes. |
| Browse records | Table | Tree for hierarchy with arrow navigation. Use a plain list for independent links. |
| Read generated content | Message inside Conversation | Supply text and status. Keep parsing in the app and let Message announce completion once. |
| Publish long-form content | Prose | Keep controls and navigation outside the prose wrapper. |

## Before wiring a control

**One selected record.** Use RadioGroup when a persistent choice changes the working object. Give the group a name and the rows stable string IDs. A FieldLabel can wrap RadioGroupItem and its row content. A normal span inside the label can align a name, preview and value. Keep separate actions outside that label. The SDK can pass `null` to `onValueChange`. If the application always needs a selection, use `onValueChange={(next) => { if (next !== null) setId(next) }}`. If clearing is meaningful, store the nullable value and show the empty case. Key edits and toggles by record ID. Select A, change it, select B and return to A.

**Quantities.** A NumberInput with custom children needs a NumberInputGroup containing NumberInputDecrement, NumberInputControl and NumberInputIncrement. Name all three in terms of their row. Keep enough room for both 44px touch actions and the longest formatted value. Accept an empty draft while typing. Decide whether to restore, reject or omit it at commit time. Compute totals before formatting and keep digits aligned as they grow. After confirmation, test both changing the decision and returning focus.

**Data graphics.** Preserve the proportions of the object in a thumbnail. A square card and a narrow bookmark should still look different. Use the same scale for comparable thumbnails. For a signal, derive the overview and detail from the same samples. Leave space for ticks and labels at the extremes. Keep the SVG viewBox stable and vary its internal coordinates. A change in selection should update the main graphic, its label and its related actions together. If the graphic merely repeats adjacent text, hide it from assistive technology.

## Two compositions to test

**An order across filters.** Keep quantities by stable ID outside the filtered rows. List hidden nonzero lines at the total. Derive the confirmation and receipt from one snapshot. Cancel restores the original view, quantities and trigger focus. Use the visible selection behavior below only for an action scoped to the current results.

**A single checkbox.** The callback can receive true, false or "indeterminate". For a boolean model use `onCheckedChange={(value) => setDone(value === true)}`. Boolean coercion would treat the mixed string as checked. Let a group derive a parent’s mixed state.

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
- /screens/photos — albums, nondestructive adjustments, comparison and export
- /screens/issues — a filterable queue, acceptance criteria and a copyable brief
- /screens/kit — live examples paired with install commands
- /screens/docs — deep links, searchable chapters and a cancellable local run
