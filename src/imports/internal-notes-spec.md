INTERNAL NOTES (Before/After + Done Services Rule)
Rule requirement (must reflect in flows)

Users with Service status = Completed/Done should have the option to add notes upon completion (admin-side).

Implement this in two ways:

On Appointment Detail page: If status is Completed → show “Add Internal Notes” button

In Internal Notes module: notes can be created by selecting a completed appointment

Internal Notes List

Table:

Note ID

User

Service

Appointment Date

Status (Draft/Final)

Has Images (Y/N)

Actions (View/Edit)

Filters:

By service

By user

By date

Has images toggle

Create / Edit Internal Note

Fields:

Link to Appointment (required; only completed appointments selectable)

User auto-filled

Service auto-filled

Note Title

Treatment summary (textarea)

What was done (textarea)

Products used (multi-select)

Before images upload (multi-upload)

After images upload (multi-upload)

Visibility toggles (controlled by Settings):

Show to user? (if allowed)

Show before/after to user? (if allowed)

Status: Draft / Final
Buttons: Save Draft, Publish, Cancel