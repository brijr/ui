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

## Reference routes

- /screens/settings — editable identity and immediate preferences
- /screens/files — compact browsing and image inspection
- /screens/agent — tool activity, output and follow-up prompts
- /screens/records — filtering, selection and export
- /screens/product — live print editor with sliders and JPEG export
- /screens/article — long-form type, media and captions
